"use client";

import Link from "next/link";
import { MythosPreviewEmbed } from "./MythosPreviewEmbed";
import { WaitlistConsent } from "./WaitlistConsent";
import {
  MYTHOS_DESIGN_PREVIEW_PATH,
  MYTHOS_PREVIEW_IFRAME_TITLE,
  MYTHOS_PREVIEW_WIP_LABEL,
} from "@/lib/mythos-preview-embed";
import { WAITLIST_CTA_LABEL, WAITLIST_MAILTO } from "@/lib/site";

export function PreviewStudio() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:py-14">
      <div className="max-w-3xl">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-label">
          {MYTHOS_PREVIEW_WIP_LABEL}
        </p>
        <h1 className="mt-3 font-heading text-[clamp(1.75rem,4vw,2.5rem)] text-heading">
          Mythos Writer design preview
        </h1>
        <p className="mt-4 text-[1.02rem] leading-[1.7] text-body">
          <span className="font-semibold text-heading">Interactive design preview</span>
          {" — "}
          a Liquid Neon concept of Mythos Writer, not the shipping desktop app. One writing
          partner you can chat or call with — on your keys, local, or with AI off so you write
          by hand. Demo coach-marks are a site walkthrough only and do not ship in the desktop
          app. The bundled preview includes its own layout and theme controls.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={WAITLIST_MAILTO}
            aria-describedby="waitlist-consent-preview"
            className="inline-flex min-h-[44px] items-center justify-center rounded-pill bg-brand px-5 py-3 text-center text-sm font-semibold text-inverse shadow-glow-1"
          >
            {WAITLIST_CTA_LABEL}
          </a>
          <Link
            href="/mythos/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-pill border border-hairline bg-glass px-5 py-3 text-center text-sm font-medium text-heading"
          >
            Back to Mythos Writer
          </Link>
        </div>
        <WaitlistConsent
          id="waitlist-consent-preview"
          className="mt-3 max-w-xl text-xs leading-[1.6] text-muted"
        />
      </div>

      <section className="mt-10" id="mythos-design-preview" aria-labelledby="mythos-design-preview-heading">
        <h2 id="mythos-design-preview-heading" className="sr-only">
          Embedded Mythos Writer design preview
        </h2>
        <MythosPreviewEmbed
          src={MYTHOS_DESIGN_PREVIEW_PATH}
          title={MYTHOS_PREVIEW_IFRAME_TITLE}
          fullscreenHref={MYTHOS_DESIGN_PREVIEW_PATH}
        />
      </section>
    </div>
  );
}