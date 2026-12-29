import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "./Nav";
import { ShowcaseProgressSummary } from "./ShowcaseProgressSummary";
import {
  MYTHOS_ROUTE,
  QUESTING_MISSION_LINE,
  QUESTING_MISSION_SUBLINE,
  QUESTING_ROUTE,
  QUESTING_WAITLIST_CTA_LABEL,
  QUESTING_WAITLIST_MAILTO,
  formatMythosLaunch,
  formatMythosPrice,
} from "@/lib/site";

export function AtlasHome() {
  return (
    <div className="atlas">
      <Nav />
      <main id="main">
        <header className="atlas-page-hero atlas-page-hero-compact atlas-page-hero-questing-promo">
          <div className="atlas-page-hero-media" aria-hidden="true">
            <Image
              src="/atlas/cave.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="atlas-cover"
            />
            <div className="atlas-scrim" />
          </div>
          <div className="atlas-page-hero-inner">
            <p className="atlas-kicker">
              <span className="atlas-soon">Being built</span>
            </p>
            <h1 className="atlas-page-title" style={{ textWrap: "balance" }}>
              <span translate="no">Questing</span>
            </h1>
            <p className="atlas-mission atlas-page-lede" style={{ textWrap: "balance" }}>
              &ldquo;{QUESTING_MISSION_LINE}
              <br />
              {QUESTING_MISSION_SUBLINE}&rdquo;
            </p>
            <p className="atlas-page-lede" style={{ textWrap: "pretty" }}>
              A local jobs app for workers, homeowners, and local businesses.
            </p>
            <div className="atlas-page-actions atlas-page-actions-start">
              <Link href={QUESTING_ROUTE} className="atlas-btn">
                Questing overview
              </Link>
              <a className="atlas-btn atlas-btn-soft" href={QUESTING_WAITLIST_MAILTO}>
                {QUESTING_WAITLIST_CTA_LABEL}
              </a>
            </div>
            <ShowcaseProgressSummary
              sourcePagePath="public/questing/progress/index.html"
              overviewHref="/questing/progress/"
              linkLabel="Questing so far"
            />
          </div>
        </header>

        <section className="atlas-strip" aria-labelledby="mythos-spot-heading">
          <div className="atlas-section-inner">
            <h2 id="mythos-spot-heading" className="atlas-section-title" style={{ textWrap: "balance" }}>
              Also in progress
            </h2>
            <ul className="atlas-grid atlas-grid-products" style={{ maxWidth: "28rem" }}>
              <li>
                <Link
                  href={MYTHOS_ROUTE}
                  className="atlas-dest"
                  style={{ "--atlas-tint": "var(--atlas-tint-mythos)" } as CSSProperties}
                >
                  <span className="atlas-dest-img">
                    <Image
                      src="/atlas/forest.webp"
                      alt=""
                      fill
                      sizes="(min-width: 900px) 28rem, 100vw"
                      className="atlas-cover"
                    />
                  </span>
                  <span className="atlas-dest-body">
                    <span className="atlas-dest-meta">
                      <span className="atlas-soon">{formatMythosLaunch()}</span>
                      <span className="atlas-dest-price">{formatMythosPrice()}</span>
                    </span>
                    <h3 translate="no">Mythos Writer</h3>
                    <p>
                      Local-first fiction studio for Windows. One writing partner on your keys — or none.
                    </p>
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}