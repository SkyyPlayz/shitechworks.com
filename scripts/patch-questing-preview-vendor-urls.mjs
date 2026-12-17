/**
 * Point bundled preview runtimes at first-party React / ReactDOM / Babel copies.
 * Run after updating public/questing/previews/*.html from gist exports.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";

const REPLACEMENTS = [
  [
    "https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js",
    "/questing/previews/vendor/react.production.min.js",
  ],
  [
    "https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js",
    "/questing/previews/vendor/react-dom.production.min.js",
  ],
  [
    "https://cdn.jsdelivr.net/npm/@babel/standalone@7.29.0/babel.min.js",
    "/questing/previews/vendor/babel.min.js",
  ],
];

const MANIFEST_RE = /<script type="__bundler\/manifest">\s*(\{[\s\S]*?\})\s*<\/script>/;
const EXT_RESOURCES_RE =
  /<script type="__bundler\/ext_resources">\s*(\[[\s\S]*?\])\s*<\/script>/;

function patchJavascriptSource(source) {
  let out = source;
  for (const [from, to] of REPLACEMENTS) {
    out = out.split(from).join(to);
  }
  return out;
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
  if (!js.includes("jsdelivr")) continue;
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

function patchFile(path) {
  let html = readFileSync(path, "utf8");
  const manifestMatch = html.match(MANIFEST_RE);
  if (!manifestMatch) throw new Error(`No manifest in ${path}`);
  const manifest = patchManifest(JSON.parse(manifestMatch[1]));
  html = html.replace(MANIFEST_RE, `<script type="__bundler/manifest">\n${JSON.stringify(manifest)}\n  </script>`);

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
  patchFile(new URL(`../public/questing/previews/${name}`, import.meta.url));
  console.log("patched", name);
}