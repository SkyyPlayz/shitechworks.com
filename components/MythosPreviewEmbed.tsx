"use client";

import { useCallback, useId, useRef, useState } from "react";
import {
  MYTHOS_PREVIEW_LOAD_BUTTON_LABEL,
  MYTHOS_PREVIEW_OPEN_FULL_ARIA,
  MYTHOS_PREVIEW_OPEN_FULL_LABEL,
  MYTHOS_PREVIEW_PLACEHOLDER_LEDE,
} from "@/lib/mythos-preview-embed";

type MythosPreviewEmbedProps = {
  src: string;
  title: string;
  fullscreenHref: string;
};

export function MythosPreviewEmbed({ src, title, fullscreenHref }: MythosPreviewEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const descriptionId = useId();

  const handleLoad = useCallback(() => {
    setLoaded(true);
    requestAnimationFrame(() => {
      iframeRef.current?.focus();
    });
  }, []);

  return (
    <div className="questing-preview-embed">
      <div className="questing-preview-frame">
        {!loaded ? (
          <div
            className="questing-preview-placeholder"
            role="region"
            aria-labelledby={descriptionId}
          >
            <p id={descriptionId} className="questing-preview-placeholder-lede">
              {MYTHOS_PREVIEW_PLACEHOLDER_LEDE}
            </p>
            <button type="button" className="questing-preview-load-btn" onClick={handleLoad}>
              {MYTHOS_PREVIEW_LOAD_BUTTON_LABEL}
            </button>
          </div>
        ) : (
          <iframe
            ref={iframeRef}
            className="questing-preview-iframe"
            src={src}
            title={title}
            sandbox="allow-scripts allow-same-origin"
            tabIndex={0}
          />
        )}
      </div>
      {loaded ? (
        <p className="questing-preview-embed-footer">
          <a
            href={fullscreenHref}
            target="_blank"
            rel="noopener noreferrer"
            className="questing-preview-open-full"
            aria-label={MYTHOS_PREVIEW_OPEN_FULL_ARIA}
          >
            {MYTHOS_PREVIEW_OPEN_FULL_LABEL}
          </a>
        </p>
      ) : null}
    </div>
  );
}