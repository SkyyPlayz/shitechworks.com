import Image from "next/image";
import Link from "next/link";
import { QuestingPlannedBadge } from "./QuestingPlannedBadge";
import { QuestingWaitlistActions } from "./QuestingWaitlistActions";
import { WaitlistConsent } from "./WaitlistConsent";
import {
  MYTHOS_LAUNCH_LABEL,
  MYTHOS_ROUTE,
  QUESTING_COPY_BUSINESS_TEMP,
  QUESTING_COPY_FEES_EXACT,
  QUESTING_COPY_PAYMENTS_CONFIRM,
  QUESTING_COPY_PROOF_RULE,
  QUESTING_COPY_TRUST_BACKGROUND_CHECK,
  QUESTING_COPY_TRUST_ID_BADGE,
  QUESTING_MISSION_LINE,
  QUESTING_MISSION_SUBLINE,
  QUESTING_PLATFORM_LINE,
  SUPPORT_CONTACT_ROUTE,
  formatMythosPrice,
} from "@/lib/site";
import {
  QUESTING_CLAIMING_PHASE1_NOTE,
  QUESTING_HEAT_MAP_DISCLAIMER,
  QUESTING_HEAT_MAP_LABEL,
  QUESTING_HEAT_MAP_QUOTE,
  QUESTING_LONG_TERM_DREAM_LABEL,
  QUESTING_LONG_TERM_DREAM_QUOTE,
  QUESTING_MARKETPLACE_BARTER_BODY,
  QUESTING_STARTS_LINCOLN_LINE,
} from "@/lib/questing-overview-content";
import { QuestingHeatMapConcept } from "./QuestingHeatMapConcept";

const LEAD_COMPARISON_LINE =
  "On lead-based apps, pros pay for every lead, even when they don\u2019t get the job. On Questing, pros pay nothing until a job is done, then 10%.";

const WAITLIST_CONSENT_ID = "waitlist-consent-questing";

export function QuestingOverview() {
  return (
    <>
      <header className="atlas-page-hero atlas-page-hero-compact" id="top">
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
            <span className="atlas-soon">In planning</span>
          </p>
          <h1 id="questing-title" className="atlas-page-title" style={{ textWrap: "balance" }}>
            <span translate="no">Questing</span>
          </h1>
          <p className="questing-overview-mission" style={{ textWrap: "balance" }}>
            &ldquo;{QUESTING_MISSION_LINE}
            <br />
            {QUESTING_MISSION_SUBLINE}&rdquo;
          </p>
          <p className="atlas-page-lede" style={{ textWrap: "pretty" }}>
            A local jobs app for workers, homeowners, and local businesses.
          </p>
          <p className="questing-overview-status">
            Questing is in planning and design. It is not available yet.
          </p>
          <QuestingWaitlistActions consentId={WAITLIST_CONSENT_ID} />
          <WaitlistConsent
            id={WAITLIST_CONSENT_ID}
            product="questing"
            className="questing-overview-consent atlas-consent-block"
          />
        </div>
      </header>

      <div className="questing-overview-body">
        <section
          className="questing-overview-section questing-overview-panel"
          id="app-preview"
          aria-labelledby="app-preview-heading"
        >
          <div className="questing-overview-section-label">
            <h2 id="app-preview-heading" style={{ margin: 0 }}>
              Interactive app preview
            </h2>
            <QuestingPlannedBadge />
          </div>
          <div className="questing-overview-placeholder">
            <p>A planned interactive preview of the Questing app will go here when it is ready.</p>
            <p>
              <strong>Planned.</strong> Not a released app. No working app features are shown yet.
            </p>
          </div>
        </section>

        <section
          className="questing-overview-section questing-overview-panel"
          id="problems"
          aria-labelledby="problems-heading"
        >
          <h2 id="problems-heading">The problems I want to solve</h2>
          <ul className="questing-overview-problem-grid">
            <li className="questing-overview-problem-card">
              <p>
                <strong>Finding help is a gamble.</strong> If you are a homeowner or a local business and
                you need good help, you often end up posting in Facebook groups or on Craigslist. Then you
                hope someone shows up, hope they are safe, and hope they know what they are doing.
              </p>
            </li>
            <li className="questing-overview-problem-card">
              <p>
                <strong>Good workers can&rsquo;t easily prove their work.</strong> Skilled people who want
                to work and live independently don&rsquo;t have an easy way to find steady local work and
                prove what they can do.
              </p>
            </li>
            <li className="questing-overview-problem-card">
              <p>
                <strong>Small towns are underserved.</strong> On lead-based apps, I found one handyman in
                Lincoln County, in Thayne, and none based in Afton or Kemmerer.
              </p>
            </li>
            <li className="questing-overview-problem-card">
              <p>
                <strong>Paying for leads that go nowhere.</strong> On lead-based apps, pros pay for every
                lead, even when they don&rsquo;t get the job.
              </p>
            </li>
          </ul>
        </section>

        <section
          className="questing-overview-section questing-overview-panel"
          id="why-building"
          aria-labelledby="why-heading"
        >
          <h2 id="why-heading">Why I&rsquo;m building Questing</h2>
          <p>Questing is the main reason I started my company.</p>
          <p>
            <strong>What it is:</strong> a local jobs app. A homeowner or business posts a job with what
            needs doing, what it pays, and where it is. Local workers see it on a map and apply.
          </p>
          <p>
            <strong>What it&rsquo;s for:</strong> I want to help people work and live more independently.
            I also want to help local businesses and homeowners find and hire the right people for the
            job.
          </p>
          <p>
            <strong>The goal:</strong> work for just about every job type, so wherever you are and
            whatever you do, you can find a job and get paid the same day. In-person jobs come first, and
            digital jobs later.
          </p>
          <p>
            <strong>How we get there:</strong> start with the jobs that are simplest to set up, both
            legally and practically, then move into more complicated ones.
          </p>
          <p className="questing-overview-dream-label" id="long-term-dream">
            {QUESTING_LONG_TERM_DREAM_LABEL}
          </p>
          <blockquote className="questing-overview-blockquote" aria-labelledby="long-term-dream">
            {QUESTING_LONG_TERM_DREAM_QUOTE.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <footer>— Skyy</footer>
          </blockquote>
          <p className="questing-overview-expansion-disclaimer">{QUESTING_HEAT_MAP_DISCLAIMER}</p>
          <p className="questing-overview-starts-local">{QUESTING_STARTS_LINCOLN_LINE}</p>

          <div className="questing-heatmap-block" id="jobs-heat-map" aria-labelledby="heat-map-heading">
            <h3 id="heat-map-heading">{QUESTING_HEAT_MAP_LABEL}</h3>
            <blockquote className="questing-overview-blockquote">
              <p>{QUESTING_HEAT_MAP_QUOTE}</p>
              <footer>— Skyy</footer>
            </blockquote>
            <p className="questing-overview-heatmap-disclaimer">{QUESTING_HEAT_MAP_DISCLAIMER}</p>
            <QuestingHeatMapConcept />
          </div>
          <p className="atlas-signature">
            — Skyy, founder, <span translate="no">Sky High Infinite Techwork</span>
          </p>
        </section>

        <section
          className="questing-overview-section questing-overview-panel"
          id="how-it-works"
          aria-labelledby="how-heading"
        >
          <h2 id="how-heading">How it works</h2>
          <ol className="questing-overview-steps">
            <li>
              <span className="questing-overview-step-num" aria-hidden="true">
                1
              </span>
              <div className="min-w-0">
                <strong>Post a job.</strong> A homeowner or business posts what needs doing, what it pays,
                and where it is.{" "}
                <span>
                  When posting, choose a paid job or an unpaid help request.{" "}
                  <QuestingPlannedBadge />
                </span>
              </div>
            </li>
            <li>
              <span className="questing-overview-step-num" aria-hidden="true">
                2
              </span>
              <div className="min-w-0">
                <strong>Find work nearby.</strong> Local workers see open jobs on a map and apply.
              </div>
            </li>
            <li>
              <span className="questing-overview-step-num" aria-hidden="true">
                3
              </span>
              <div className="min-w-0">
                <strong>Do the job and add proof.</strong> The worker checks in, does the work, and adds
                photo or video proof.
              </div>
            </li>
            <li>
              <span className="questing-overview-step-num" aria-hidden="true">
                4
              </span>
              <div className="min-w-0">
                <strong>Confirm and pay.</strong> {QUESTING_COPY_PAYMENTS_CONFIRM}
              </div>
            </li>
            <li>
              <span className="questing-overview-step-num" aria-hidden="true">
                5
              </span>
              <div className="min-w-0">
                <strong>Rate each other.</strong> Both sides rate each other, and the finished job is
                added to the worker&rsquo;s portfolio.
              </div>
            </li>
          </ol>
          <p style={{ marginTop: "1.25rem" }}>
            {QUESTING_CLAIMING_PHASE1_NOTE}
          </p>
          <p style={{ marginTop: "0.85rem" }}>
            <strong>Chat:</strong> Each job has its own chat. Chats are kept after the job ends for
            disputes, and admins can see them. Job chats are not private from admins.
          </p>
        </section>

        <section
          className="questing-overview-section questing-overview-panel"
          id="different"
          aria-labelledby="diff-heading"
        >
          <h2 id="diff-heading">What makes Questing different</h2>
          <h3>Two-way ratings</h3>
          <p>
            After every job, both sides rate each other. Workers rate job posters, and posters rate workers.
            Everyone has a public overall score, so good workers and good job posters both stand out.
          </p>
          <p>
            Each profile has a worker side and an employer side. The public score blends both.
          </p>
          <h3>A portfolio built from real proof</h3>
          <p>{QUESTING_COPY_PROOF_RULE}</p>
          <p>
            Workers can prove their skills from finished jobs, and businesses can see actual past work
            before they hire.
          </p>
          <h3>Pay only when the job is done</h3>
          <p>
            Questing charges 10% when a job is done. Workers pay nothing to look for work or apply.
          </p>
          <p style={{ marginTop: "1rem" }}>
            <strong>Also planned for launch:</strong>
          </p>
          <ul className="questing-overview-phase-list">
            <li>
              Unpaid help requests, for people who can&rsquo;t afford to pay or want a hand with their own
              project. Helpers still earn ratings and proof. <QuestingPlannedBadge />
            </li>
            <li>
              {QUESTING_COPY_TRUST_ID_BADGE} <QuestingPlannedBadge />
            </li>
            <li>
              {QUESTING_COPY_TRUST_BACKGROUND_CHECK} <QuestingPlannedBadge />
            </li>
            <li>
              Safety basics: report a problem, and an SOS option. <QuestingPlannedBadge />
            </li>
          </ul>
        </section>

        <section className="questing-overview-section questing-overview-panel" id="who" aria-labelledby="who-heading">
          <h2 id="who-heading">Who Questing is for</h2>
          <h3>Workers</h3>
          <p>
            Find local jobs near you. Build a track record from real, finished work. Take your portfolio
            with you.
          </p>
          <h3>Homeowners and individuals</h3>
          <p>
            Post a job and see who you&rsquo;re hiring, including their ratings and past work. Or ask for
            unpaid help when you need a hand.
          </p>
          <h3>Local businesses</h3>
          <p>
            Find reliable short-term help, and see what someone has done before you hire them.
          </p>
          <p>
            {QUESTING_COPY_BUSINESS_TEMP}{" "}
            <QuestingPlannedBadge />
          </p>
        </section>

        <section className="questing-overview-section questing-overview-panel" id="fees" aria-labelledby="fees-heading">
          <h2 id="fees-heading">Fair fees</h2>
          <p>{QUESTING_COPY_FEES_EXACT}</p>
          <p>{LEAD_COMPARISON_LINE}</p>
          <div className="questing-overview-compare">
            <QuestingCompareCard
              title="Pay per lead"
              body="Pros pay for every lead, even when they don&rsquo;t get the job."
            />
            <QuestingCompareCard
              title="Pay 10% when done"
              body="On Questing, pros pay nothing until a job is done, then 10%."
            />
          </div>
          <ul style={{ marginTop: "1.25rem" }}>
            <li>
              On lead-based apps, only customers can rate. Pros can&rsquo;t rate customers. On Questing,
              both sides rate each other.
            </li>
            <li>
              On lead-based apps, pros add portfolio photos by hand. Nothing ties them to proof that a job
              was done. On Questing, the portfolio is built from job proof.
            </li>
          </ul>
        </section>

        <section className="questing-overview-section questing-overview-panel" id="trust" aria-labelledby="trust-heading">
          <h2 id="trust-heading">Built for trust</h2>
          <ul className="questing-overview-phase-list">
            <li>
              {QUESTING_COPY_TRUST_ID_BADGE} <QuestingPlannedBadge />
            </li>
            <li>
              {QUESTING_COPY_TRUST_BACKGROUND_CHECK} <QuestingPlannedBadge />
            </li>
            <li>Photo or video proof of finished work.</li>
            <li>Public scores for workers and job posters.</li>
            <li>
              Each job has its own chat. Chats are kept after the job ends for disputes, and admins can see
              them. Job chats are not private from admins.
            </li>
            <li>Report a problem, and an SOS option.</li>
            <li>If a job is disputed, the payout waits until it is settled.</li>
          </ul>
        </section>

        <section
          className="questing-overview-section questing-overview-panel questing-overview-planned-lead"
          id="marketplace-barter"
          aria-labelledby="marketplace-barter-heading"
        >
          <div className="questing-overview-section-label">
            <h2 id="marketplace-barter-heading" className="questing-overview-planned-lead-title">
              Marketplace and barter
            </h2>
            <QuestingPlannedBadge />
          </div>
          {QUESTING_MARKETPLACE_BARTER_BODY.map((paragraph) => (
            <p key={paragraph.slice(0, 28)}>{paragraph}</p>
          ))}
        </section>

        <section
          className="questing-overview-section questing-overview-panel"
          id="social-planned"
          aria-labelledby="social-heading"
        >
          <div className="questing-overview-section-label">
            <h2 id="social-heading" style={{ margin: 0 }}>
              Social
            </h2>
            <QuestingPlannedBadge />
          </div>
          <p>
            A local social side with human-made content only, no ads, and no short-form video feed
            culture. Think old Instagram plus Vine: mostly images with some video. Friends and direct
            messages. Local range by default, with a movable location to explore other places.
          </p>
        </section>

        <section
          className="questing-overview-section questing-overview-panel"
          id="discovery-planned"
          aria-labelledby="discovery-heading"
        >
          <div className="questing-overview-section-label">
            <h2 id="discovery-heading" style={{ margin: 0 }}>
              Discovery feed
            </h2>
            <QuestingPlannedBadge />
          </div>
          <p>Two sides: &ldquo;Jobs for you&rdquo; and &ldquo;Workers for you&rdquo;.</p>
          <p>
            The workers side shows the best local workers, tuned to the job types you hire for. Workers get
            auto-made videos from their portfolios, and can make their own or pay for custom ones.
          </p>
        </section>

        <section
          className="questing-overview-section questing-overview-panel"
          id="roadmap"
          aria-labelledby="roadmap-heading"
        >
          <h2 id="roadmap-heading">Planned phases</h2>
          <p>
            Questing starts with the core app. The bigger parts come later, as they become possible.
          </p>
          <h3>
            Phase 1: launch <QuestingPlannedBadge />
          </h3>
          <ul className="questing-overview-phase-list">
            <li>Post paid jobs and unpaid help requests.</li>
            <li>Find jobs on a map and in a list.</li>
            <li>Apply, and the job poster chooses who to hire.</li>
            <li>{QUESTING_CLAIMING_PHASE1_NOTE}</li>
            <li>Check in, add photo or video proof, and mark the job complete.</li>
            <li>The job poster confirms the work.</li>
            <li>Two-way ratings and one public overall score.</li>
            <li>A portfolio of finished jobs, with an export button.</li>
            <li>
              {QUESTING_COPY_TRUST_ID_BADGE} <QuestingPlannedBadge />
            </li>
            <li>
              {QUESTING_COPY_TRUST_BACKGROUND_CHECK} <QuestingPlannedBadge />
            </li>
            <li>Payments and simple payout.</li>
            <li>Report a problem, and SOS.</li>
          </ul>
          <h3>
            Next after launch <QuestingPlannedBadge />
          </h3>
          <ul className="questing-overview-phase-list">
            <li>Community events and community project posts.</li>
          </ul>
          <h3>
            Later phases <QuestingPlannedBadge />
          </h3>
          <ul className="questing-overview-phase-list">
            <li>Marketplace and barter (see the planned section above).</li>
            <li>Business accounts.</li>
            <li>Social and the discovery feed (see the planned sections above).</li>
            <li>In-app banking.</li>
            <li>Accounts for ages 16 and up, run by a parent. Launch is adults only.</li>
            <li>Opt-in games, once there is a good plan.</li>
          </ul>
          <p style={{ marginTop: "1.25rem" }}>
            {QUESTING_PLATFORM_LINE}
          </p>
        </section>

        <section
          className="questing-overview-section questing-overview-panel"
          id="launch-area"
          aria-labelledby="launch-heading"
        >
          <h2 id="launch-heading">Starting local</h2>
          <p>Questing starts in Lincoln County, Wyoming. After that, it expands to Idaho Falls.</p>
          <div className="questing-overview-launch-path" aria-hidden="true">
            <span>Lincoln County, WY</span>
            <span>→</span>
            <span>Idaho Falls</span>
          </div>
        </section>

        <section className="questing-overview-section questing-overview-panel" id="today" aria-labelledby="today-heading">
          <h2 id="today-heading">Where Questing is today</h2>
          <p>Questing is a plan in the works. I am finishing the design first, then building.</p>
        </section>

        <section
          className="questing-overview-section questing-overview-panel"
          id="vision-preview"
          aria-labelledby="vision-preview-heading"
        >
          <div className="questing-overview-section-label">
            <h2 id="vision-preview-heading" style={{ margin: 0 }}>
              Long-term vision preview
            </h2>
            <QuestingPlannedBadge />
          </div>
          <div className="questing-overview-placeholder">
            <p>
              A planned preview of what Questing could grow into over time will go here when it is ready.
            </p>
            <p>
              <strong>Planned.</strong> Future goals, not launch features. No working preview yet.
            </p>
          </div>
        </section>

        <section className="questing-overview-section questing-overview-panel" id="follow" aria-labelledby="follow-heading">
          <h2 id="follow-heading">Follow Questing</h2>
          <p>Want updates on Questing? Join the email list.</p>
          <QuestingWaitlistActions consentId={WAITLIST_CONSENT_ID} />
          <p style={{ marginTop: "1.25rem" }}>
            Questions or want to talk?{" "}
            <Link href={SUPPORT_CONTACT_ROUTE}>Contact me</Link>.
          </p>
        </section>

        <section className="questing-overview-mythos" aria-labelledby="mythos-also-heading">
          <h2 id="mythos-also-heading">
            Also from <span translate="no">Sky High Infinite Techwork</span>: Mythos Writer
          </h2>
          <p>
            Mythos Writer is a story partner you can talk to. It takes notes on everything, so none of it
            gets lost.
          </p>
          <p>
            {formatMythosPrice()}, one-time. {MYTHOS_LAUNCH_LABEL}.
          </p>
          <Link href={MYTHOS_ROUTE} className="atlas-btn atlas-btn-soft">
            Mythos Writer overview
          </Link>
        </section>
      </div>
    </>
  );
}

function QuestingCompareCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="questing-overview-compare-card min-w-0">
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
}