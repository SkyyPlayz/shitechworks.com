/**
 * Refresh public/questing/previews/*.html template bodies from Questing-Ops .dc.html sources.
 * Preserves each file's existing bundler shell (manifest, unpack script, support uuid).
 *
 * Usage (after cloning Questing-Ops):
 *   node scripts/import-questing-dc-previews.mjs [path-to-Questing-Ops]
 */
import { gzipSync } from "node:zlib";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const shitechRoot = fileURLToPath(new URL("../", import.meta.url));
const defaultQuestingOps = fileURLToPath(new URL("../../Questing-Ops/", import.meta.url));
const questingOps = process.argv[2] ?? defaultQuestingOps;

const PHASE1_SUPPORT_ID = "e2d3c369-b702-4c08-924b-3343786febc3";
const HZ_META =
  '<meta name="hz:slide-selector" content="[data-canvas-width]"><meta name="hz:canvas-width" content="1280"><meta name="hz:canvas-height" content="900">';

function readQuesting(rel) {
  return readFileSync(`${questingOps}/${rel}`, "utf8");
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

function replaceScriptJson(html, type, value) {
  const parsed = parseScriptJson(html, type);
  const serialized = JSON.stringify(value);
  return (
    html.slice(0, parsed.bodyStart) +
    `\n${serialized}\n  ` +
    html.slice(parsed.end)
  );
}

function buildPhase1Inner(appHtml) {
  let out = appHtml.replace(/^<!doctype html>/i, "<!DOCTYPE html>");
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
  return out;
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

function updateSupportBlob(phase1Html, supportSource) {
  const parsed = parseScriptJson(phase1Html, "manifest");
  const manifest = parsed.value;
  const entry = manifest[PHASE1_SUPPORT_ID];
  if (!entry) throw new Error("support entry missing from phase1 manifest");
  entry.compressed = true;
  entry.data = gzipSync(Buffer.from(supportSource, "utf8")).toString("base64");
  return replaceScriptJson(phase1Html, "manifest", manifest);
}

const supportJs = readQuesting("end-goal-design/artifact/support.js");

const phase1Path = `${shitechRoot}/public/questing/previews/phase1.html`;
const endGoalPath = `${shitechRoot}/public/questing/previews/end-goal.html`;

let phase1Html = readFileSync(phase1Path, "utf8");
const phase1App = readQuesting("phase-1-design/artifact/App.dc.html");
phase1Html = replaceScriptJson(
  phase1Html,
  "template",
  buildPhase1Inner(phase1App),
);
phase1Html = updateSupportBlob(phase1Html, supportJs);
writeFileSync(phase1Path, phase1Html);
console.log("updated phase1.html");

let endGoalHtml = readFileSync(endGoalPath, "utf8");
const jobHtml = readQuesting("end-goal-design/artifact/Job Quests.dc.html");
const oldTemplate = parseScriptJson(endGoalHtml, "template").value;
endGoalHtml = replaceScriptJson(
  endGoalHtml,
  "template",
  buildEndGoalInner(oldTemplate, jobHtml),
);
writeFileSync(endGoalPath, endGoalHtml);
console.log("updated end-goal.html");