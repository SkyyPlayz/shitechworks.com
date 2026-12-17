import Link from "next/link";
import { Nav } from "./Nav";
import { QUESTING_ROUTE } from "@/lib/site";

export function QuestingAboutPage() {
  return (
    <div className="atlas">
      <Nav />
      <main id="main">
        <article className="atlas-prose">
          <p className="atlas-crumb">
            <Link href={QUESTING_ROUTE}>
              <span translate="no">Questing</span>
            </Link>
          </p>
          <h1 style={{ textWrap: "balance" }}>
            About{" "}
            <span translate="no">Questing</span>
          </h1>
          <p className="atlas-mission" style={{ textWrap: "pretty" }}>
            &ldquo;Wherever you are, whatever you do, find work and get paid the same day.&rdquo;
          </p>
          <p>
            I want to help people work and live more independently. I also want to help local
            businesses and homeowners find and hire the right people for the job.
          </p>
          <p>It starts in Lincoln County, WY.</p>
          <p className="atlas-signature">
            — Skyy, founder, <span translate="no">Sky High Infinite Techwork</span>
          </p>
          <div className="atlas-page-actions atlas-page-actions-start">
            <Link href={QUESTING_ROUTE} className="atlas-btn atlas-btn-soft">
              Back to{" "}
              <span translate="no">Questing</span>
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}