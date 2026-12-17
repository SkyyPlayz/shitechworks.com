/**
 * Point Mythos Writer bundled preview runtimes at first-party React / ReactDOM / Babel copies.
 * Run after updating public/mythos/previews/mythos-writer-design.html from gist exports.
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
const SHIM_MARK = 'id="mythos-preview-sandbox-shim"';
const SHIM_SOURCE = readFileSync(
  new URL("./mythos-preview-sandbox-shim.js", import.meta.url),
  "utf8",
);
const SHIM_TAG = `<script ${SHIM_MARK}>\n${SHIM_SOURCE}\n</script>`;
const VENDOR_INLINE_MARK = 'id="mythos-preview-vendor-inline"';

const publicRoot = new URL("../public/", import.meta.url);

function readPublicBinary(relPath) {
  return readFileSync(new URL(relPath, publicRoot));
}

function buildInlineVendorTag() {
  const react = readPublicBinary("mythos/previews/vendor/react.production.min.js");
  const reactDom = readPublicBinary("mythos/previews/vendor/react-dom.production.min.js");
  return `<script ${VENDOR_INLINE_MARK}>
/* First-party React runtimes (inlined for sandboxed iframe embeds). */
${react.toString("utf8")}
${reactDom.toString("utf8")}
</script>`;
}

function inlineFontDataUrls(source) {
  const fontDir = new URL("mythos/previews/vendor/fonts/", publicRoot);
  let out = source;
  for (const name of readdirSync(fontDir)) {
    if (!name.endsWith(".woff2")) continue;
    const path = `${VENDOR_PREFIX}/fonts/${name}`;
    const b64 = readFileSync(new URL(name, fontDir)).toString("base64");
    const dataUrl = `data:font/woff2;base64,${b64}`;
    out = out.split(path).join(dataUrl);
    out = out.split(`${path})`).join(`${dataUrl})`);
  }
  return out;
}

const VENDOR_PREFIX = "/mythos/previews/vendor";
const GSTATIC_LORA_PREFIX = "https://fonts.gstatic.com/s/lora/v37/";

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
];

const MANIFEST_BLOCK_RE =
  /<script type="__bundler\/manifest">\s*(\{[\s\S]*?\})\s*<\/script>/g;
const EXT_RESOURCES_RE =
  /<script type="__bundler\/ext_resources">\s*(\[[\s\S]*?\])\s*<\/script>/;
const GOOGLE_FONTS_PRECONNECT =
  '<link rel=\\"preconnect\\" href=\\"https://fonts.googleapis.com\\"><link rel=\\"preconnect\\" href=\\"https://fonts.gstatic.com\\" crossorigin=\\"\\">';

function patchFontsAndPreconnect(source) {
  let out = source.split(GSTATIC_LORA_PREFIX).join(`${VENDOR_PREFIX}/fonts/`);
  out = out.split(GOOGLE_FONTS_PRECONNECT).join("");
  return out;
}

function patchJavascriptSource(source) {
  let out = source;
  for (const [from, to] of REPLACEMENTS) {
    out = out.split(from).join(to);
  }
  out = patchFontsAndPreconnect(out);
  return inlineFontDataUrls(out);
}

function filterExtEntries(entries) {
  if (!Array.isArray(entries)) return entries;
  return entries.filter((item) => {
    const id = item?.id ?? "";
    return (
      !id.includes("react.production.min.js") && !id.includes("react-dom.production.min.js")
    );
  });
}

function patchManifest(manifest) {
  for (const entry of Object.values(manifest)) {
    if (!entry?.compressed || typeof entry.data !== "string") continue;
    const raw = Buffer.from(entry.data, "base64");
    let js;
    try {
      js = gunzipSync(raw).toString("utf8");
    } catch {
      continue;
    }
    if (
      !js.includes("jsdelivr") &&
      !js.includes("unpkg") &&
      !js.includes("fonts.gstatic") &&
      !js.includes("fonts.googleapis")
    ) {
      continue;
    }
    const patched = patchJavascriptSource(js);
    entry.data = gzipSync(Buffer.from(patched, "utf8")).toString("base64");
  }
  return manifest;
}

function injectHeadBootstrap(html) {
  const headOpen = html.match(/<head[^>]*>/i);
  if (!headOpen) throw new Error("No <head> in mythos preview html");
  const idx = headOpen.index + headOpen[0].length;
  const blocks = [];
  if (!html.includes(SHIM_MARK)) blocks.push(SHIM_TAG);
  if (!html.includes(VENDOR_INLINE_MARK)) blocks.push(buildInlineVendorTag());
  if (blocks.length === 0) return html;
  return `${html.slice(0, idx)}\n${blocks.join("\n")}\n${html.slice(idx)}`;
}

function patchFile(path) {
  let html = readFileSync(path, "utf8");
  html = injectHeadBootstrap(html);
  html = patchJavascriptSource(html);

  html = html.replace(MANIFEST_BLOCK_RE, (block, json) => {
    const manifest = patchManifest(JSON.parse(json));
    return `<script type="__bundler/manifest">\n${JSON.stringify(manifest)}\n  </script>`;
  });

  const extMatch = html.match(EXT_RESOURCES_RE);
  if (extMatch) {
    const ext = filterExtEntries(JSON.parse(extMatch[1]));
    html = html.replace(
      EXT_RESOURCES_RE,
      `<script type="__bundler/ext_resources">\n${JSON.stringify(ext)}\n  </script>`,
    );
  }

  if (!html.includes('lang="en"')) {
    html = html.replace(/<html(?![^>]*\blang=)/, '<html lang="en"');
  }

  writeFileSync(path, html);
}

const target = new URL(
  "../public/mythos/previews/mythos-writer-design.html",
  import.meta.url,
);
patchFile(target);
console.log("patched mythos-writer-design.html");