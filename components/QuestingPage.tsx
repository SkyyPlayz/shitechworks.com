import Link from "next/link";
import { AppProductSubnav } from "./AppProductSubnav";
import { Nav } from "./Nav";
import { WaitlistConsent } from "./WaitlistConsent";
import {
  QUESTING_ABOUT_ROUTE,
  QUESTING_WAITLIST_CTA_LABEL,
  QUESTING_WAITLIST_MAILTO,
} from "@/lib/site";

export function QuestingPage() {
  return (
    <div className="atlas">
      <Nav />
      <main id="main">
        <section className="atlas-prose atlas-prose-hero" aria-labelledby="questing-title">
          <h1 id="questing-title" style={{ textWrap: "balance" }}>
            <span translate="no">Questing</span>
          </h1>
          <p className="atlas-page-lede" style={{ textWrap: "pretty" }}>
            Coming later.
          </p>
          <div className="atlas-page-actions atlas-page-actions-start" id="waitlist">
            <a
              className="atlas-btn"
              href={QUESTING_WAITLIST_MAILTO}
              aria-describedby="waitlist-consent-questing"
            >
              {QUESTING_WAITLIST_CTA_LABEL}
            </a>
            <Link href={QUESTING_ABOUT_ROUTE} className="atlas-btn atlas-btn-soft">
              About{" "}
              <span translate="no">Questing</span>
            </Link>
          </div>
          <WaitlistConsent
            id="waitlist-consent-questing"
            product="questing"
            className="atlas-consent atlas-consent-block"
          />
        </section>
        <div className="atlas-section-inner atlas-subnav-wrap">
          <AppProductSubnav product="questing" />
        </div>
      </main>
    </div>
  );
}