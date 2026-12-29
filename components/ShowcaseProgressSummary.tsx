import type { CSSProperties } from "react";
import Link from "next/link";
import { loadShowcaseProgressFromHtml } from "@/lib/load-showcase-progress";

export type ShowcaseProgressSummaryProps = {
  /** Repo-relative path to the owner showcase HTML, e.g. public/questing/progress/index.html */
  sourcePagePath: string;
  /** Full overview page, e.g. /questing/progress/ */
  overviewHref: string;
  linkLabel: string;
};

export function ShowcaseProgressSummary({
  sourcePagePath,
  overviewHref,
  linkLabel,
}: ShowcaseProgressSummaryProps) {
  const { percent, percentLabelSuffix, road } = loadShowcaseProgressFromHtml(sourcePagePath);
  const progressLabel = `${percent}% ${percentLabelSuffix}`;

  return (
    <div className="atlas-showcase-progress">
      <div
        className="atlas-showcase-progress-count"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={progressLabel}
      >
        <span className="atlas-showcase-progress-percent">{percent}%</span>
        <span className="atlas-showcase-progress-count-label">{percentLabelSuffix}</span>
      </div>
      <div
        className="atlas-showcase-progress-way"
        role="img"
        aria-label={progressLabel}
      >
        {road.map((row) => (
          <span
            key={row.id}
            className={`atlas-showcase-progress-way-seg atlas-showcase-progress-c-${row.id}`}
            style={
              {
                "--showcase-share": row.share,
                "--showcase-full": `${row.part}%`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <ul className="atlas-showcase-progress-parts">
        {road.map((row) => (
          <li key={row.id} className={`atlas-showcase-progress-c-${row.id}`}>
            <span>{row.name}</span>
            <b>{row.part}%</b>
          </li>
        ))}
      </ul>
      <p className="atlas-showcase-progress-link-wrap">
        <Link href={overviewHref} className="atlas-showcase-progress-link">
          {linkLabel}
        </Link>
      </p>
    </div>
  );
}