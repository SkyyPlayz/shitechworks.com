import Link from "next/link";
import { Nav } from "./Nav";
import {
  MYTHOS_ABOUT_ROUTE,
  MYTHOS_ROUTE,
  QUESTING_ABOUT_ROUTE,
  QUESTING_MISSION_LINE,
  QUESTING_MISSION_SUBLINE,
  QUESTING_ROUTE,
} from "@/lib/site";

export function CompanyAboutPage() {
  return (
    <div className="atlas">
      <Nav />
      <main id="main">
        <article className="atlas-prose">
          <h1 style={{ textWrap: "balance" }}>
            <span translate="no">Sky High Infinite Techwork</span>
          </h1>
          <p className="atlas-page-lede" style={{ textWrap: "pretty" }}>
            Two products in progress: Mythos Writer and Questing.
          </p>

          <section aria-labelledby="about-mythos-heading">
            <h2 id="about-mythos-heading" style={{ textWrap: "balance" }}>
              <span translate="no">Mythos Writer</span>
            </h2>
            <p>
              What I set out to build is simple: a story partner you can talk to. It&rsquo;s like a
              friend who listens to you talk about your story and takes notes on everything, so none
              of it gets lost.
            </p>
            <p>
              Mythos Writer comes down to three things: your notes, your manuscript, and an AI
              assistant. Your story stays yours.
            </p>
            <p>
              <Link href={MYTHOS_ROUTE} className="atlas-inline-link">
                Mythos Writer overview
              </Link>
              {" · "}
              <Link href={MYTHOS_ABOUT_ROUTE} className="atlas-inline-link">
                Founder note
              </Link>
            </p>
          </section>

          <section aria-labelledby="about-questing-heading">
            <h2 id="about-questing-heading" style={{ textWrap: "balance" }}>
              <span translate="no">Questing</span>
            </h2>
            <p className="atlas-mission" style={{ textWrap: "pretty" }}>
              &ldquo;{QUESTING_MISSION_LINE}
              <br />
              {QUESTING_MISSION_SUBLINE}&rdquo;
            </p>
            <p>
              I want to help people work and live more independently. I also want to help local
              businesses and homeowners find and hire the right people for the job. It starts in
              Lincoln County, WY.
            </p>
            <p>
              <Link href={QUESTING_ROUTE} className="atlas-inline-link">
                Questing overview
              </Link>
              {" · "}
              <Link href={QUESTING_ABOUT_ROUTE} className="atlas-inline-link">
                About Questing
              </Link>
            </p>
          </section>

          <p className="atlas-signature">
            — Skyy, founder, <span translate="no">Sky High Infinite Techwork</span>
          </p>
        </article>
      </main>
    </div>
  );
}