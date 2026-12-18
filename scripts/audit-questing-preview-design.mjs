/**
 * Audit Questing-Ops .dc.html design sources for site copy and a11y gaps (report only).
 * Usage: node scripts/audit-questing-preview-design.mjs [path-to-Questing-Ops]
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const questingOps =
  process.argv[2] ??
  fileURLToPath(new URL("../../Questing-Ops/", import.meta.url));

const FILES = [
  {
    label: "Phase 1 (App.dc.html)",
    path: "03-frontend/phase-1-design/artifact/App.dc.html",
  },
  {
    label: "End goal (Job Quests.dc.html)",
    path: "03-frontend/end-goal-design/artifact/Job Quests.dc.html",
  },
];

const WORD_CHECKS = [
  { id: "escrow", re: /\bescrow\b/i },
  { id: "invest", re: /\binvest(?:ing|ment)?\b/i },
  { id: "employer", re: /\bemployer\b/i },
  { id: "employee", re: /\bemployee\b/i },
  { id: "class", re: /\bclass(?:es)?\b/i },
  { id: "skill tree", re: /skill tree/i },
  { id: "Hire for $", re: /Hire for \{\{/i },
  { id: "Thumbtack", re: /Thumbtack/i },
  { id: "Tanner", re: /Tanner/i },
  {
    id: "contract (legal)",
    re: /\bcontract\b/i,
    skip: (line) =>
      /\bcontractor\b/i.test(line) ||
      /\bcontractors\b/i.test(line) ||
      /subcontract/i.test(line),
  },
];

function lineMatches(line, check) {
  if (!check.re.test(line)) return false;
  return check.skip ? !check.skip(line) : true;
}

function auditWords(filePath, label) {
  const lines = readFileSync(`${questingOps}/${filePath}`, "utf8").split("\n");
  const hits = [];
  for (const check of WORD_CHECKS) {
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (lineMatches(line, check)) {
        hits.push({
          term: check.id,
          line: i + 1,
          excerpt: line.trim().slice(0, 140),
        });
      }
    }
  }
  return { label, hits };
}

function auditInputs(filePath, label) {
  const html = readFileSync(`${questingOps}/${filePath}`, "utf8");
  const lines = html.split("\n");
  const inputRe = /<(?:input|textarea)\b[^>]*>/gi;
  const gaps = [];
  let globalHasFocusVisibleRule =
    /textarea:focus-visible|input:focus-visible/.test(html) &&
    /button:focus-visible/.test(html);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let m;
    inputRe.lastIndex = 0;
    while ((m = inputRe.exec(line))) {
      const tag = m[0];
      const typeMatch = /type=["']([^"']+)["']/i.exec(tag);
      const type = (typeMatch?.[1] ?? "text").toLowerCase();
      if (type === "hidden" || type === "radio" || type === "checkbox") continue;
      const hasLabel =
        /aria-label=/i.test(tag) ||
        /aria-labelledby=/i.test(tag) ||
        /<label\b/i.test(lines[i - 1] ?? "") ||
        /<label\b/i.test(line);
      const outlineNone = /outline:\s*none/i.test(tag);
      gaps.push({
        line: i + 1,
        tag: tag.slice(0, 120),
        missingLabel: !hasLabel,
        outlineNone,
      });
    }
  }

  const missingLabels = gaps.filter((g) => g.missingLabel);
  const outlineNone = gaps.filter((g) => g.outlineNone);

  return {
    label,
    controlCount: gaps.length,
    globalHasFocusVisibleRule,
    missingLabels,
    outlineNone,
  };
}

const wordReports = FILES.map((f) => auditWords(f.path, f.label));
const inputReports = FILES.map((f) => auditInputs(f.path, f.label));

console.log(JSON.stringify({ wordReports, inputReports }, null, 2));