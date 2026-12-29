import { readFileSync } from "fs";
import { join } from "path";

export type ShowcaseProgressRoadRow = {
  id: string;
  name: string;
  share: number;
  part: number;
};

export type ShowcaseProgressData = {
  percent: number;
  /** Text from the progress page count line (after the percent). */
  percentLabelSuffix: string;
  road: readonly ShowcaseProgressRoadRow[];
};

type RoadTuple = [string, string, number, number];

function parseDataJson(html: string): {
  percent: number;
  road: RoadTuple[];
} {
  const match = html.match(/<script type="application\/json" id="data">([\s\S]*?)<\/script>/);
  if (!match?.[1]) {
    throw new Error("Showcase progress HTML is missing <script id=\"data\"> JSON.");
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(match[1]) as unknown;
  } catch (cause) {
    throw new Error("Showcase progress HTML has invalid #data JSON.", { cause });
  }
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("Showcase progress #data JSON must be an object.");
  }
  const record = parsed as { percent?: unknown; road?: unknown };
  if (typeof record.percent !== "number" || !Number.isFinite(record.percent)) {
    throw new Error("Showcase progress #data JSON must include a finite numeric percent.");
  }
  if (!Array.isArray(record.road)) {
    throw new Error("Showcase progress #data JSON must include a road array.");
  }
  const road: RoadTuple[] = [];
  for (const entry of record.road) {
    if (!Array.isArray(entry) || entry.length < 4) {
      throw new Error("Showcase progress road entry must be a 4-tuple.");
    }
    const [id, name, share, part] = entry;
    if (typeof id !== "string" || typeof name !== "string") {
      throw new Error("Showcase progress road id and name must be strings.");
    }
    if (typeof share !== "number" || typeof part !== "number") {
      throw new Error("Showcase progress road share and part must be numbers.");
    }
    road.push([id, name, share, part]);
  }
  return { percent: record.percent, road };
}

function parsePercentLabelSuffix(html: string): string {
  const match = html.match(/<p class="count">[\s\S]*?<span>([^<]+)<\/span>/);
  const suffix = match?.[1]?.trim();
  if (!suffix) {
    throw new Error("Showcase progress HTML is missing the count line label <span> text.");
  }
  return suffix;
}

/** Read owner showcase progress from a static HTML file at build time (server-only). */
export function loadShowcaseProgressFromHtml(sourcePagePath: string): ShowcaseProgressData {
  const abs = join(process.cwd(), sourcePagePath);
  const html = readFileSync(abs, "utf8");
  const { percent, road } = parseDataJson(html);
  const percentLabelSuffix = parsePercentLabelSuffix(html);
  return {
    percent,
    percentLabelSuffix,
    road: road.map(([id, name, share, part]) => ({ id, name, share, part })),
  };
}