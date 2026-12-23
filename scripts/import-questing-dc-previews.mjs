/**
 * Refresh public/questing/previews/*.html template bodies from Questing-Ops .dc.html sources.
 * Preserves each file's existing bundler shell (manifest, unpack script, support uuid).
 *
 * Sources (Questing-Ops main @ 3e9cbe1, artifact versions 1798053953-ce77 / 1798055068-211d):
 *   03-frontend/phase-1-design/artifact/App.dc.html + images/
 *   03-frontend/end-goal-design/artifact/Job Quests.dc.html + images/
 *
 * Usage (after cloning Questing-Ops):
 *   node scripts/import-questing-dc-previews.mjs [path-to-Questing-Ops]
 */
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const shitechRoot = fileURLToPath(new URL("../", import.meta.url));
const defaultQuestingOps = fileURLToPath(new URL("../../Questing-Ops/", import.meta.url));
const questingOps = process.argv[2] ?? defaultQuestingOps;

const PHASE1_ARTIFACT = "03-frontend/phase-1-design/artifact";
const END_GOAL_ARTIFACT = "03-frontend/end-goal-design/artifact";
const PHASE1_DC = `${PHASE1_ARTIFACT}/App.dc.html`;
const END_GOAL_DC = `${END_GOAL_ARTIFACT}/Job Quests.dc.html`;

const PHASE1_IMAGES_PUBLIC = "/questing/previews/phase1/images";
const END_GOAL_IMAGES_PUBLIC = "/questing/previews/end-goal/images";

const PHASE1_SUPPORT_ID = "e2d3c369-b702-4c08-924b-3343786febc3";
const HZ_META =
  '<meta name="hz:slide-selector" content="[data-canvas-width]"><meta name="hz:canvas-width" content="1280"><meta name="hz:canvas-height" content="900">';

function readQuesting(rel) {
  return readFileSync(`${questingOps}/${rel}`, "utf8");
}

function readSyncJson(artifactDir) {
  return JSON.parse(readFileSync(`${questingOps}/${artifactDir}/SYNC.json`, "utf8"));
}

function syncPreviewImages(artifactDir, destDir) {
  const src = `${questingOps}/${artifactDir}/images`;
  mkdirSync(destDir, { recursive: true });
  cpSync(src, destDir, { recursive: true });
}

/** Map design `/_blob/<id>` URLs to first-party preview image paths (see SYNC.json). */
function rewriteBlobImageUrls(html, syncImages, publicBase) {
  let out = html;
  for (const [filename, blobPath] of Object.entries(syncImages)) {
    const siteUrl = `${publicBase}/${filename}`;
    out = out.split(blobPath).join(siteUrl);
  }
  return out;
}

function parseScriptJson(html, type) {
  const open = `<script type="__bundler/${type}">`;
  const start = html.indexOf(open);
  if (start < 0) throw new Error(`Missing ${type} in preview html`);
  const bodyStart = start + open.length;
  const end = html.indexOf("</script>", bodyStart);
  return {
    html,
    start,
    bodyStart,
    end,
    value: JSON.parse(html.slice(bodyStart, end).trim()),
  };
}

/**
 * Prevent the HTML parser from closing the bundler <script> on embedded `</script>`.
 * Post-process JSON text so parsed templates still contain real `</script>` tags.
 */
function serializeBundlerTemplateJson(html) {
  return JSON.stringify(html).replace(/<\/script/gi, "<" + String.raw`\u002F` + "script");
}

function serializeScriptJsonValue(type, value) {
  if (type === "template" && typeof value === "string") {
    return serializeBundlerTemplateJson(value);
  }
  return JSON.stringify(value);
}

function replaceScriptJson(html, type, value) {
  const parsed = parseScriptJson(html, type);
  const serialized = serializeScriptJsonValue(type, value);
  return (
    html.slice(0, parsed.bodyStart) +
    `\n${serialized}\n  ` +
    html.slice(parsed.end)
  );
}

function buildPhase1Inner(appHtml, syncImages) {
  let out = rewriteBlobImageUrls(appHtml, syncImages, PHASE1_IMAGES_PUBLIC);
  out = out.replace(/^<!doctype html>/i, "<!DOCTYPE html>");
  out = out.replace(
    "<script src=\"./support.js\"></script>",
    `<script src="${PHASE1_SUPPORT_ID}"></script>`,
  );
  if (!out.includes("hz:canvas-width")) {
    out = out.replace(
      `<script src="${PHASE1_SUPPORT_ID}"></script>`,
      `<script src="${PHASE1_SUPPORT_ID}"></script>${HZ_META}`,
    );
  }
  out = out.replace(/<html lang="en">\s*\n<head>/i, '<html lang="en"><head>');
  out = neutralizePremountDomEventHandlers(out);
  return out;
}

/**
 * Bundler previews DOMParser-insert the template before dc-runtime compiles x-dc.
 * A data: URI <img onLoad="{{ mapReady }}"> fires a native onload with mustache
 * stripped to a bare identifier, causing ReferenceError. The design also calls
 * mapInit via mapFind() timers; drop the attribute so React never needs premount.
 * (dc-runtime maps onload→onLoad when the attribute is present at compile time.)
 */
function neutralizePremountDomEventHandlers(html) {
  return html.replace(/\s+onLoad="\{\{\s*mapReady\s*\}\}"/gi, "");
}

function buildEndGoalInner(oldInner, jobHtml) {
  const xdc = jobHtml.indexOf("<x-dc>");
  if (xdc < 0) throw new Error("Job Quests.dc.html missing <x-dc>");
  const prefixEnd = oldInner.indexOf("<x-dc>");
  if (prefixEnd < 0) throw new Error("end-goal template missing <x-dc>");
  const packedSuffix = "<script data-packed-step=\"\">window.__packedStep('parsed', false);";
  const suffixStart = oldInner.indexOf(packedSuffix);
  if (suffixStart < 0) throw new Error("end-goal template missing packed-step suffix");
  const jobBodyEnd = jobHtml.lastIndexOf("</script>");
  if (jobBodyEnd < 0) throw new Error("Job Quests missing closing script");
  const jobMiddle = jobHtml.slice(xdc, jobBodyEnd + "</script>".length);
  return oldInner.slice(0, prefixEnd) + jobMiddle + "\n\n\n" + oldInner.slice(suffixStart);
}

const phase1Path = `${shitechRoot}/public/questing/previews/phase1.html`;
const endGoalPath = `${shitechRoot}/public/questing/previews/end-goal.html`;

syncPreviewImages(
  PHASE1_ARTIFACT,
  `${shitechRoot}/public/questing/previews/phase1/images`,
);
syncPreviewImages(
  END_GOAL_ARTIFACT,
  `${shitechRoot}/public/questing/previews/end-goal/images`,
);
console.log("synced preview images");

const phase1Sync = readSyncJson(PHASE1_ARTIFACT);
const endGoalSync = readSyncJson(END_GOAL_ARTIFACT);

let phase1Html = readFileSync(phase1Path, "utf8");
const phase1App = readQuesting(PHASE1_DC);
phase1Html = replaceScriptJson(
  phase1Html,
  "template",
  buildPhase1Inner(phase1App, phase1Sync.images),
);
writeFileSync(phase1Path, phase1Html);
console.log("updated phase1.html");

let endGoalHtml = readFileSync(endGoalPath, "utf8");
let jobHtml = readQuesting(END_GOAL_DC);
jobHtml = rewriteBlobImageUrls(jobHtml, endGoalSync.images, END_GOAL_IMAGES_PUBLIC);
const oldTemplate = parseScriptJson(endGoalHtml, "template").value;
endGoalHtml = replaceScriptJson(
  endGoalHtml,
  "template",
  buildEndGoalInner(oldTemplate, jobHtml),
);
writeFileSync(endGoalPath, endGoalHtml);
console.log("updated end-goal.html");