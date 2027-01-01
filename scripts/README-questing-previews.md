# Questing design previews (shitechworks.com)

Static bundles under `public/questing/previews/` power the tap-to-load embeds on `/questing/`.

## Port from Questing-Ops

Prerequisites: clone [Questing-Ops](https://github.com/SkyyPlayz/Questing-Ops) beside this repo (or pass its path as the first argument).

```bash
# Phase 1: generated public copy only (never import artifact/App.dc.html)
node scripts/import-questing-dc-previews.mjs /path/to/Questing-Ops
node scripts/patch-questing-preview-vendor-urls.mjs
npm run build
```

The import script runs `python3 .github/scripts/build-public-preview.py --out` and `--check` inside Questing-Ops. The check must report **0 problems** before anything is written.

End goal still comes from `03-frontend/end-goal-design/artifact/Job Quests.dc.html` until that pipeline gets a public builder too; the import skips `end-goal.html` when the source is unchanged.

## Site rules (unchanged by import)

- Tap-to-load embed; no third-party requests before activation
- iframe `sandbox="allow-scripts"` only
- Local React / Babel / Leaflet under `public/questing/previews/vendor/`
- Google Fonts stripped by the vendor patch script