"use client";

import { useCallback, useId, useRef, useState } from "react";
import {
  QUESTING_PREVIEW_END_GOAL_MAP_NOTE,
  QUESTING_PREVIEW_LOAD_BUTTON_LABEL,
  QUESTING_PREVIEW_OPEN_FULL_ARIA_END_GOAL,
  QUESTING_PREVIEW_OPEN_FULL_ARIA_PHASE1,
  QUESTING_PREVIEW_OPEN_FULL_LABEL,
  QUESTING_PREVIEW_PLACEHOLDER_LEDE,
} from "@/lib/questing-preview-embed";

export type QuestingPreviewEmbedVariant = "phase1" | "endGoal";

type QuestingPreviewEmbedProps = {
  src: string;
  title: string;
  fullscreenHref: string;
  variant: QuestingPreviewEmbedVariant;
};

export function QuestingPreviewEmbed({
  src,
  title,
  fullscreenHref,
  variant,
}: QuestingPreviewEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const descriptionId = useId();
  const openFullAriaLabel =
    variant === "phase1"
      ? QUESTING_PREVIEW_OPEN_FULL_ARIA_PHASE1
      : QUESTING_PREVIEW_OPEN_FULL_ARIA_END_GOAL;

  const handleLoad = useCallback(() => {
    setLoaded(true);
    requestAnimationFrame(() => {
      iframeRef.current?.focus();
    });
  }, []);

  return (
    <div className="questing-preview-embed">
      <div className="questing-preview-device">
        <div className="questing-preview-frame">
        {!loaded ? (
          <div
            className="questing-preview-placeholder"
            role="region"
            aria-labelledby={descriptionId}
          >
            <p id={descriptionId} className="questing-preview-placeholder-lede">
              {QUESTING_PREVIEW_PLACEHOLDER_LEDE}
            </p>
            {variant === "endGoal" ? (
              <p className="questing-preview-placeholder-note">{QUESTING_PREVIEW_END_GOAL_MAP_NOTE}</p>
            ) : null}
            <button type="button" className="questing-preview-load-btn" onClick={handleLoad}>
              {QUESTING_PREVIEW_LOAD_BUTTON_LABEL}
            </button>
          </div>
        ) : (
          <iframe
            ref={iframeRef}
            className="questing-preview-iframe"
            src={src}
            title={title}
            sandbox="allow-scripts"
            tabIndex={0}
          />
        )}
        </div>
      </div>
      {loaded ? (
        <p className="questing-preview-embed-footer">
          <a
            href={fullscreenHref}
            target="_blank"
            rel="noopener noreferrer"
            className="questing-preview-open-full"
            aria-label={openFullAriaLabel}
          >
            {QUESTING_PREVIEW_OPEN_FULL_LABEL}
          </a>
        </p>
      ) : null}
    </div>
  );
}