/**
 * Point Mythos Writer bundled preview runtimes at first-party React / ReactDOM / Babel copies.
 * Run after updating public/mythos/previews/mythos-writer-design.html from gist exports.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";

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
  return patchFontsAndPreconnect(out);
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

function patchFile(path) {
  let html = readFileSync(path, "utf8");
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