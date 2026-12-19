/**
 * Point bundled preview runtimes at first-party React / ReactDOM / Babel copies.
 * Run after updating public/questing/previews/*.html from Questing-Ops imports.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { patchPhase1MapPinchZoom } from "./questing-phase1-preview-patches.mjs";

const publicRoot = new URL("../public/", import.meta.url);
const VENDOR_PREFIX = "/questing/previews/vendor";
const SHIM_MARK = 'id="questing-preview-sandbox-shim"';
const SHIM_SOURCE = readFileSync(
  new URL("./questing-preview-sandbox-shim.js", import.meta.url),
  "utf8",
);
const SHIM_TAG = `<script ${SHIM_MARK}>\n${SHIM_SOURCE}\n</script>`;
const VENDOR_INLINE_MARK = 'id="questing-preview-vendor-inline"';

function readVendor(relPath) {
  return readFileSync(new URL(relPath, publicRoot), "utf8");
}

function buildInlineVendorTag() {
  const react = readVendor("questing/previews/vendor/react.production.min.js");
  const reactDom = readVendor("questing/previews/vendor/react-dom.production.min.js");
  return `<script ${VENDOR_INLINE_MARK}>
/* First-party React runtimes (inlined for sandboxed iframe embeds). */
${react}
${reactDom}
</script>`;
}

function injectHeadBootstrap(html) {
  const headOpen = html.match(/<head[^>]*>/i);
  if (!headOpen) throw new Error("No <head> in preview html");
  const idx = headOpen.index + headOpen[0].length;
  const blocks = [];
  if (!html.includes(SHIM_MARK)) blocks.push(SHIM_TAG);
  if (!html.includes(VENDOR_INLINE_MARK)) blocks.push(buildInlineVendorTag());
  if (blocks.length === 0) return html;
  return `${html.slice(0, idx)}\n${blocks.join("\n")}\n${html.slice(idx)}`;
}

const REPLACEMENTS = [
  [
    "https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js",
    `${VENDOR_PREFIX}/react.production.min.js`,
  ],
  [
    "https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js",
    `${VENDOR_PREFIX}/react-dom.production.min.js`,
  ],
  [
    "https://cdn.jsdelivr.net/npm/@babel/standalone@7.29.0/babel.min.js",
    `${VENDOR_PREFIX}/babel.min.js`,
  ],
  [
    "https://unpkg.com/react@18.3.1/umd/react.production.min.js",
    `${VENDOR_PREFIX}/react.production.min.js`,
  ],
  [
    "https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js",
    `${VENDOR_PREFIX}/react-dom.production.min.js`,
  ],
  [
    "https://unpkg.com/@babel/standalone@7.29.0/babel.min.js",
    `${VENDOR_PREFIX}/babel.min.js`,
  ],
  [
    "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
    `${VENDOR_PREFIX}/leaflet/leaflet.css`,
  ],
  [
    "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
    `${VENDOR_PREFIX}/leaflet/leaflet.js`,
  ],
  [
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    `${VENDOR_PREFIX}/leaflet/images/marker-icon-2x.png`,
  ],
  [
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    `${VENDOR_PREFIX}/leaflet/images/marker-icon.png`,
  ],
  [
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    `${VENDOR_PREFIX}/leaflet/images/marker-shadow.png`,
  ],
];

const MANIFEST_RE = /<script type="__bundler\/manifest">\s*(\{[\s\S]*?\})\s*<\/script>/;
const EXT_RESOURCES_RE =
  /<script type="__bundler\/ext_resources">\s*(\[[\s\S]*?\])\s*<\/script>/;
function parseBundlerScriptJson(html, type) {
  const open = `<script type="__bundler/${type}">`;
  const start = html.indexOf(open);
  if (start < 0) throw new Error(`Missing __bundler/${type} in preview html`);
  const bodyStart = start + open.length;
  const end = html.indexOf("</script>", bodyStart);
  return {
    html,
    bodyStart,
    end,
    value: JSON.parse(html.slice(bodyStart, end).trim()),
  };
}

function serializeBundlerTemplateJson(html) {
  return JSON.stringify(html).replace(/<\/script/gi, "<" + String.raw`\u002F` + "script");
}

function replaceBundlerScriptJson(html, type, value) {
  const parsed = parseBundlerScriptJson(html, type);
  const serialized =
    type === "template" && typeof value === "string"
      ? serializeBundlerTemplateJson(value)
      : JSON.stringify(value);
  return html.slice(0, parsed.bodyStart) + `\n${serialized}\n  ` + html.slice(parsed.end);
}

const GOOGLE_FONT_LINK_RE =
  /<link[^>]+href=(?:\\"|")https:\/\/fonts\.(?:googleapis|gstatic)\.com[^>]+>/g;

function stripGoogleFontTags(source) {
  return source.replace(GOOGLE_FONT_LINK_RE, "");
}

function patchJavascriptSource(source) {
  let out = source;
  for (const [from, to] of REPLACEMENTS) {
    out = out.split(from).join(to);
  }
  return stripGoogleFontTags(out);
}

function manifestChunkNeedsPatch(js) {
  return (
    js.includes("jsdelivr") ||
    js.includes("unpkg.com") ||
    js.includes("fonts.googleapis") ||
    js.includes("fonts.gstatic") ||
    js.includes("@license React")
  );
}

function syncReactChunks(manifest) {
  const reactVendor = readVendor("questing/previews/vendor/react.production.min.js");
  const reactDomVendor = readVendor("questing/previews/vendor/react-dom.production.min.js");
  for (const entry of Object.values(manifest)) {
    if (!entry?.compressed || typeof entry.data !== "string") continue;
    const js = gunzipSync(Buffer.from(entry.data, "base64")).toString("utf8");
    if (js.includes("react.production.min.js") && js.includes("@license React")) {
      entry.data = gzipSync(Buffer.from(reactVendor, "utf8")).toString("base64");
    } else if (js.includes("react-dom.production.min.js") && js.includes("@license React")) {
      entry.data = gzipSync(Buffer.from(reactDomVendor, "utf8")).toString("base64");
    }
  }
}

function patchManifest(manifest) {
  syncReactChunks(manifest);
  for (const entry of Object.values(manifest)) {
    if (!entry?.compressed || typeof entry.data !== "string") continue;
    const raw = Buffer.from(entry.data, "base64");
    let js;
    try {
      js = gunzipSync(raw).toString("utf8");
    } catch {
      continue;
    }
    if (!manifestChunkNeedsPatch(js)) continue;
    const patched = patchJavascriptSource(js);
    entry.data = gzipSync(Buffer.from(patched, "utf8")).toString("base64");
  }
  return manifest;
}

function patchExtResources(entries) {
  return entries.filter((item) => {
    const id = item?.id ?? "";
    return (
      !id.includes("react.production.min.js") && !id.includes("react-dom.production.min.js")
    );
  });
}

function patchPhase1TemplateInHtml(html) {
  const parsed = parseBundlerScriptJson(html, "template");
  if (typeof parsed.value !== "string" || !parsed.value.includes("data-qmap")) return html;
  const patched = patchPhase1MapPinchZoom(parsed.value);
  if (patched === parsed.value) return html;
  return replaceBundlerScriptJson(html, "template", patched);
}

function patchFile(path, { patchPhase1Template = false } = {}) {
  let html = readFileSync(path, "utf8");
  if (patchPhase1Template) {
    html = patchPhase1TemplateInHtml(html);
  }
  html = injectHeadBootstrap(html);
  const manifestMatch = html.match(MANIFEST_RE);
  if (!manifestMatch) throw new Error(`No manifest in ${path}`);
  const manifest = patchManifest(JSON.parse(manifestMatch[1]));
  html = html.replace(
    MANIFEST_RE,
    `<script type="__bundler/manifest">\n${JSON.stringify(manifest)}\n  </script>`,
  );

  const extMatch = html.match(EXT_RESOURCES_RE);
  if (extMatch) {
    const ext = patchExtResources(JSON.parse(extMatch[1]));
    html = html.replace(
      EXT_RESOURCES_RE,
      `<script type="__bundler/ext_resources">\n${JSON.stringify(ext)}\n  </script>`,
    );
  }

  html = patchJavascriptSource(html);
  writeFileSync(path, html);
}

for (const name of ["phase1.html", "end-goal.html"]) {
  patchFile(new URL(`../public/questing/previews/${name}`, import.meta.url), {
    patchPhase1Template: name === "phase1.html",
  });
  console.log("patched", name);
}