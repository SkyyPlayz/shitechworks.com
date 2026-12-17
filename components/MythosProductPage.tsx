import Image from "next/image";
import Link from "next/link";
import { Nav } from "./Nav";
import { WaitlistConsent } from "./WaitlistConsent";
import {
  formatMythosLaunch,
  formatMythosPrice,
  MYTHOS_ABOUT_ROUTE,
  PREVIEW_ROUTE,
  WAITLIST_CTA_LABEL,
  WAITLIST_MAILTO,
} from "@/lib/site";

const FEATURES = [
  {
    title: "Local-first",
    body: "Local-first and offline wherever possible. Your work stays on your machine.",
  },
  {
    title: "AI on your terms",
    body: "AI is optional, with AI Off, Local Only, and Full AI modes.",
  },
  {
    title: "One writing partner",
    body: "One writing partner chat — text in a single thread with the partner you configure.",
  },
  {
    title: "Your keys. Or none.",
    body: "Bring your own API keys, or run without them.",
  },
  {
    title: "Dictate and Read aloud",
    body: "Dictate and Read aloud work offline with zero setup.",
  },
] as const;

export function MythosProductPage() {
  const launch = formatMythosLaunch();
  const price = formatMythosPrice();

  return (
    <div className="atlas">
      <Nav />
      <main id="main">
        <header className="atlas-page-hero">
          <div className="atlas-page-hero-media" aria-hidden="true">
            <Image
              src="/atlas/forest.webp"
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
              <span className="atlas-soon">{launch}</span>
              <span className="atlas-kicker-sep" aria-hidden="true">
                ·
              </span>
              <span translate="no">Windows</span>
            </p>
            <h1 className="atlas-page-title" style={{ textWrap: "balance" }}>
              <span translate="no">Mythos Writer</span>
            </h1>
            <p className="atlas-page-lede" style={{ textWrap: "pretty" }}>
              A fiction writing studio that stays on your computer. One-time purchase at{" "}
              <span className="atlas-price">{price}</span> — no checkout until release.
            </p>
            <div className="atlas-page-actions" id="waitlist">
              <a
                className="atlas-btn"
                href={WAITLIST_MAILTO}
                aria-describedby="waitlist-consent-mythos"
              >
                {WAITLIST_CTA_LABEL}
              </a>
              <Link href={PREVIEW_ROUTE} className="atlas-btn atlas-btn-soft">
                Interactive preview
              </Link>
              <Link href={MYTHOS_ABOUT_ROUTE} className="atlas-btn atlas-btn-soft">
                About Mythos Writer
              </Link>
            </div>
            <WaitlistConsent
              id="waitlist-consent-mythos"
              className="atlas-consent atlas-consent-block"
            />
          </div>
        </header>

        <section className="atlas-section" aria-labelledby="mythos-features-heading">
          <div className="atlas-section-inner">
            <h2 id="mythos-features-heading" className="atlas-section-title" style={{ textWrap: "balance" }}>
              What you get
            </h2>
            <ul className="atlas-feature-grid">
              {FEATURES.map((feature) => (
                <li key={feature.title}>
                  <article className="atlas-feature-card">
                    <h3>{feature.title}</h3>
                    <p>{feature.body}</p>
                  </article>
                </li>
              ))}
            </ul>
            <p className="atlas-section-note">
              The first release is <span translate="no">Windows</span> only. An account is only for
              purchase and license proof — not for writing.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}