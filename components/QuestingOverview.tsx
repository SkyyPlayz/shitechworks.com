import Image from "next/image";
import Link from "next/link";
import { QuestingPhaseBadge } from "./QuestingPhaseBadge";
import { QuestingPreviewEmbed } from "./QuestingPreviewEmbed";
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
  QUESTING_BEYOND_PICKING_WORKER,
  QUESTING_BEYOND_WORK_GRAPH,
  QUESTING_PHASE1_PARTNERSHIPS_BULLETS,
  QUESTING_PHASE1_PARTNERSHIPS_INTRO,
  QUESTING_MARKETPLACE_BARTER_BODY,
  QUESTING_STARTS_LINCOLN_LINE,
} from "@/lib/questing-overview-content";
import {
  QUESTING_PHASE_SECTIONS,
  QUESTING_PHASE1_LAUNCH_FEATURES,
  QUESTING_PHASE2_FEATURES,
  QUESTING_PHASE3_FEATURES,
} from "@/lib/questing-overview-phases";
import {
  QUESTING_PREVIEW_END_GOAL_IFRAME_TITLE,
  QUESTING_PREVIEW_END_GOAL_PATH,
  QUESTING_PREVIEW_PHASE1_IFRAME_TITLE,
  QUESTING_PREVIEW_PHASE1_PATH,
  QUESTING_PREVIEW_WIP_LABEL,
} from "@/lib/questing-preview-embed";
import { QuestingHeatMapConcept } from "./QuestingHeatMapConcept";
import { QuestingWorkGraphConcept } from "./QuestingWorkGraphConcept";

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
            <span className="atlas-soon">Being built</span>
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
            Questing is being built now. It is not available yet.{" "}
            <Link href="/questing/progress/">Questing so far</Link>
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
        {QUESTING_PHASE_SECTIONS.map((section) => {
          if (section.phase === 1) {
            return (
              <section
                key={section.anchor}
                id={section.anchor}
                className="questing-overview-phase"
                aria-labelledby={`${section.anchor}-heading`}
              >
                <h2 id={`${section.anchor}-heading`} className="questing-overview-phase-title">
                  {section.title}
                </h2>

                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="app-preview"
                  aria-labelledby="app-preview-heading"
                >
                  <div className="questing-overview-section-label">
                    <h3 id="app-preview-heading">Interactive app preview</h3>
                    <QuestingPhaseBadge blockId="app-preview" />
                    <span className="questing-wip-label">{QUESTING_PREVIEW_WIP_LABEL}</span>
                  </div>
                  <QuestingPreviewEmbed
                    src={QUESTING_PREVIEW_PHASE1_PATH}
                    title={QUESTING_PREVIEW_PHASE1_IFRAME_TITLE}
                    fullscreenHref={QUESTING_PREVIEW_PHASE1_PATH}
                    variant="phase1"
                  />
                </article>

                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="problems"
                  aria-labelledby="problems-heading"
                >
                  <h3 id="problems-heading">The problems I want to solve</h3>
                  <ul className="questing-overview-problem-grid">
                    <li className="questing-overview-problem-card">
                      <p>
                        <strong>Finding help is a gamble.</strong> If you are a homeowner or a local
                        business and you need good help, you often end up posting in Facebook groups or on
                        Craigslist. Then you hope someone shows up, hope they are safe, and hope they know
                        what they are doing.
                      </p>
                    </li>
                    <li className="questing-overview-problem-card">
                      <p>
                        <strong>Good workers can&rsquo;t easily prove their work.</strong> Skilled people
                        who want to work and live independently don&rsquo;t have an easy way to find steady
                        local work and prove what they can do.
                      </p>
                    </li>
                    <li className="questing-overview-problem-card">
                      <p>
                        <strong>Small towns are underserved.</strong> On lead-based apps, I found one
                        handyman in Lincoln County, in Thayne, and none based in Afton or Kemmerer.
                      </p>
                    </li>
                    <li className="questing-overview-problem-card">
                      <p>
                        <strong>Paying for leads that go nowhere.</strong> On lead-based apps, pros pay for
                        every lead, even when they don&rsquo;t get the job.
                      </p>
                    </li>
                  </ul>
                </article>

                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="why-building"
                  aria-labelledby="why-heading"
                >
                  <h3 id="why-heading">Why I&rsquo;m building Questing</h3>
                  <p>Questing is the main reason I started my company.</p>
                  <p>
                    <strong>What it is:</strong> a local jobs app. A homeowner or business posts a job with
                    what needs doing, what it pays, and where it is. Local workers see it on a map and
                    apply.
                  </p>
                  <p>
                    <strong>What it&rsquo;s for:</strong> I want to help people work and live more
                    independently. I also want to help local businesses and homeowners find and hire the
                    right people for the job.
                  </p>
                  <p>
                    <strong>The goal:</strong> work for just about every job type, so wherever you are and
                    whatever you do, you can find a job. In-person jobs come first, and digital jobs
                    later.
                  </p>
                  <p>
                    <strong>How we get there:</strong> start with the jobs that are simplest to set up, both
                    legally and practically, then move into more complicated ones.
                  </p>
                </article>

                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="how-it-works"
                  aria-labelledby="how-heading"
                >
                  <h3 id="how-heading">How it works</h3>
                  <ol className="questing-overview-steps">
                    <li>
                      <span className="questing-overview-step-num" aria-hidden="true">
                        1
                      </span>
                      <div className="min-w-0">
                        <strong>Post a job.</strong> A homeowner or business posts what needs doing, what it
                        pays, and where it is.{" "}
                        <span>
                          When posting, choose a paid job or an unpaid help request.{" "}
                          <QuestingPhaseBadge featureKey="unpaid-help" />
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
                        <strong>Do the job and add proof.</strong> The worker checks in, does the work, and
                        adds photo or video proof.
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
                        <strong>Rate each other.</strong> Both sides rate each other, and the finished job
                        is added to the worker&rsquo;s portfolio.
                      </div>
                    </li>
                  </ol>
                  <p style={{ marginTop: "1.25rem" }}>{QUESTING_CLAIMING_PHASE1_NOTE}</p>
                  <p style={{ marginTop: "0.85rem" }}>
                    <strong>Chat:</strong> Each job has its own chat. Chats are kept after the job ends for
                    disputes, and admins can see them. Job chats are not private from admins.
                  </p>
                </article>

                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="different"
                  aria-labelledby="diff-heading"
                >
                  <h3 id="diff-heading">What makes Questing different</h3>
                  <h4>Two-way ratings</h4>
                  <p>
                    After every job, both sides rate each other. Workers rate job posters, and posters rate
                    workers. Everyone has a public overall score, so good workers and good job posters both
                    stand out.
                  </p>
                  <p>
                    Each profile has a worker side and an employer side. The public score blends both.
                  </p>
                  <h4>A portfolio built from real proof</h4>
                  <p>{QUESTING_COPY_PROOF_RULE}</p>
                  <p>
                    Workers can prove their skills from finished jobs, and businesses can see actual past work
                    before they hire.
                  </p>
                  <h4>Pay only when the job is done</h4>
                  <p>
                    Questing charges 10% when a job is done. Workers pay nothing to look for work or apply.
                  </p>
                  <p style={{ marginTop: "1rem" }}>
                    <strong>Also in phase 1:</strong>
                  </p>
                  <ul className="questing-overview-phase-list">
                    <li>
                      Unpaid help requests, for people who can&rsquo;t afford to pay or want a hand with their
                      own project. Helpers still earn ratings and proof.{" "}
                      <QuestingPhaseBadge featureKey="unpaid-help" />
                    </li>
                    <li>
                      {QUESTING_COPY_TRUST_ID_BADGE}{" "}
                      <QuestingPhaseBadge featureKey="trust-id-badge" />
                    </li>
                    <li>
                      {QUESTING_COPY_TRUST_BACKGROUND_CHECK}{" "}
                      <QuestingPhaseBadge featureKey="trust-background-check" />
                    </li>
                    <li>
                      Safety basics: report a problem, and an SOS option.{" "}
                      <QuestingPhaseBadge featureKey="safety-basics" />
                    </li>
                  </ul>
                </article>

                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="who"
                  aria-labelledby="who-heading"
                >
                  <h3 id="who-heading">Who Questing is for</h3>
                  <h4>Workers</h4>
                  <p>
                    Find local jobs near you. Build a track record from real, finished work. Take your
                    portfolio with you.
                  </p>
                  <h4>Homeowners and individuals</h4>
                  <p>
                    Post a job and see who you&rsquo;re hiring, including their ratings and past work. Or ask
                    for unpaid help when you need a hand.
                  </p>
                  <h4>Local businesses</h4>
                  <p>
                    Find reliable short-term help, and see what someone has done before you hire them.
                  </p>
                  <p>
                    {QUESTING_COPY_BUSINESS_TEMP}{" "}
                    <QuestingPhaseBadge featureKey="business-temp" />
                  </p>
                </article>

                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="fees"
                  aria-labelledby="fees-heading"
                >
                  <h3 id="fees-heading">Fair fees</h3>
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
                      On lead-based apps, only customers can rate. Pros can&rsquo;t rate customers. On
                      Questing, both sides rate each other.
                    </li>
                    <li>
                      On lead-based apps, pros add portfolio photos by hand. Nothing ties them to proof that
                      a job was done. On Questing, the portfolio is built from job proof.
                    </li>
                  </ul>
                </article>

                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="trust"
                  aria-labelledby="trust-heading"
                >
                  <h3 id="trust-heading">Built for trust</h3>
                  <ul className="questing-overview-phase-list">
                    <li>
                      {QUESTING_COPY_TRUST_ID_BADGE}{" "}
                      <QuestingPhaseBadge featureKey="trust-id-badge" />
                    </li>
                    <li>
                      {QUESTING_COPY_TRUST_BACKGROUND_CHECK}{" "}
                      <QuestingPhaseBadge featureKey="trust-background-check" />
                    </li>
                    <li>Photo or video proof of finished work.</li>
                    <li>Public scores for workers and job posters.</li>
                    <li>
                      Each job has its own chat. Chats are kept after the job ends for disputes, and admins
                      can see them. Job chats are not private from admins.
                    </li>
                    <li>Report a problem, and an SOS option.</li>
                    <li>If a job is disputed, the payout waits until it is settled.</li>
                  </ul>
                </article>

                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="build-lasting-partnerships"
                  aria-labelledby="build-lasting-partnerships-heading"
                >
                  <div className="questing-overview-section-label">
                    <h3 id="build-lasting-partnerships-heading">Build lasting partnerships</h3>
                    <QuestingPhaseBadge blockId="build-lasting-partnerships" />
                  </div>
                  <p>{QUESTING_PHASE1_PARTNERSHIPS_INTRO}</p>
                  <ul className="questing-overview-phase-list">
                    {QUESTING_PHASE1_PARTNERSHIPS_BULLETS.map((item) => (
                      <li key={item.slice(0, 32)}>{item}</li>
                    ))}
                  </ul>
                </article>

                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="phase-1-launch-list"
                  aria-labelledby="launch-scope-heading"
                >
                  <h3 id="launch-scope-heading">
                    Phase 1: launch <QuestingPhaseBadge phase={1} />
                  </h3>
                  <p>
                    Questing starts with the core app. The bigger parts come later, as they become possible.
                  </p>
                  <ul className="questing-overview-phase-list">
                    {QUESTING_PHASE1_LAUNCH_FEATURES.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                    <li>{QUESTING_CLAIMING_PHASE1_NOTE}</li>
                    <li>
                      {QUESTING_COPY_TRUST_ID_BADGE}{" "}
                      <QuestingPhaseBadge featureKey="trust-id-badge" />
                    </li>
                    <li>
                      {QUESTING_COPY_TRUST_BACKGROUND_CHECK}{" "}
                      <QuestingPhaseBadge featureKey="trust-background-check" />
                    </li>
                  </ul>
                  <p style={{ marginTop: "1.25rem" }}>{QUESTING_PLATFORM_LINE}</p>
                </article>

                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="launch-area"
                  aria-labelledby="launch-heading"
                >
                  <h3 id="launch-heading">Starting local</h3>
                  <p>Questing starts in Lincoln County, Wyoming. After that, it expands to Idaho Falls.</p>
                  <div className="questing-overview-launch-path" aria-hidden="true">
                    <span>Lincoln County, WY</span>
                    <span>→</span>
                    <span>Idaho Falls</span>
                  </div>
                </article>

                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="today"
                  aria-labelledby="today-heading"
                >
                  <h3 id="today-heading">Where Questing is today</h3>
                  <p>
                    I&apos;m building Questing now, one piece at a time. Here is how far it has come.
                  </p>
                </article>
              </section>
            );
          }

          if (section.phase === 2) {
            return (
              <section
                key={section.anchor}
                id={section.anchor}
                className="questing-overview-phase"
                aria-labelledby={`${section.anchor}-heading`}
              >
                <h2 id={`${section.anchor}-heading`} className="questing-overview-phase-title">
                  {section.title}
                </h2>
                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="phase-2-features"
                  aria-labelledby="phase-2-heading"
                >
                  <h3 id="phase-2-heading">
                    Next after launch <QuestingPhaseBadge phase={2} />
                  </h3>
                  <ul className="questing-overview-phase-list">
                    {QUESTING_PHASE2_FEATURES.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </section>
            );
          }

          if (section.phase === 3) {
            return (
              <section
                key={section.anchor}
                id={section.anchor}
                className="questing-overview-phase"
                aria-labelledby={`${section.anchor}-heading`}
              >
                <h2 id={`${section.anchor}-heading`} className="questing-overview-phase-title">
                  {section.title}
                </h2>
                <article
                  className="questing-overview-phase-block questing-overview-panel"
                  id="phase-3-features"
                  aria-labelledby="phase-3-heading"
                >
                  <h3 id="phase-3-heading">
                    Later phases <QuestingPhaseBadge phase={3} />
                  </h3>
                  <ul className="questing-overview-phase-list">
                    {QUESTING_PHASE3_FEATURES.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </section>
            );
          }

          return (
            <section
              key={section.anchor}
              id={section.anchor}
              className="questing-overview-phase"
              aria-labelledby={`${section.anchor}-heading`}
            >
              <h2 id={`${section.anchor}-heading`} className="questing-overview-phase-title">
                {section.title}
              </h2>

              <article
                className="questing-overview-phase-block questing-overview-panel"
                id="vision-preview"
                aria-labelledby="vision-preview-heading"
              >
                <div className="questing-overview-section-label">
                  <h3 id="vision-preview-heading">Long-term vision preview</h3>
                  <QuestingPhaseBadge blockId="vision-preview" />
                  <span className="questing-wip-label">{QUESTING_PREVIEW_WIP_LABEL}</span>
                </div>
                <QuestingPreviewEmbed
                  src={QUESTING_PREVIEW_END_GOAL_PATH}
                  title={QUESTING_PREVIEW_END_GOAL_IFRAME_TITLE}
                  fullscreenHref={QUESTING_PREVIEW_END_GOAL_PATH}
                  variant="endGoal"
                />
              </article>

              <article
                className="questing-overview-phase-block questing-overview-panel questing-overview-planned-lead"
                id="marketplace-barter"
                aria-labelledby="marketplace-barter-heading"
              >
                <div className="questing-overview-section-label">
                  <h3 id="marketplace-barter-heading" className="questing-overview-planned-lead-title">
                    Marketplace and barter
                  </h3>
                  <QuestingPhaseBadge blockId="marketplace-barter" />
                </div>
                {QUESTING_MARKETPLACE_BARTER_BODY.map((paragraph) => (
                  <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                ))}
              </article>

              <article
                className="questing-overview-phase-block questing-overview-panel"
                id="picking-right-worker"
                aria-labelledby="picking-right-worker-heading"
              >
                <div className="questing-overview-section-label">
                  <h3 id="picking-right-worker-heading">Picking the right worker</h3>
                  <QuestingPhaseBadge blockId="picking-right-worker" />
                </div>
                {QUESTING_BEYOND_PICKING_WORKER.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </article>

              <article
                className="questing-overview-phase-block questing-overview-panel"
                id="profile-work-graph"
                aria-labelledby="profile-work-graph-heading"
              >
                <div className="questing-overview-section-label">
                  <h3 id="profile-work-graph-heading">Profile work graph</h3>
                  <QuestingPhaseBadge blockId="profile-work-graph" />
                </div>
                {QUESTING_BEYOND_WORK_GRAPH.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
                <QuestingWorkGraphConcept />
              </article>

              <article
                className="questing-overview-phase-block questing-overview-panel"
                id="social-planned"
                aria-labelledby="social-heading"
              >
                <div className="questing-overview-section-label">
                  <h3 id="social-heading">Social</h3>
                  <QuestingPhaseBadge blockId="social-planned" />
                </div>
                <p>
                  A local social side with human-made content only, no ads, and no short-form video feed
                  culture. Think old Instagram plus Vine: mostly images with some video. Friends and direct
                  messages. Local range by default, with a movable location to explore other places.
                </p>
              </article>

              <article
                className="questing-overview-phase-block questing-overview-panel"
                id="discovery-planned"
                aria-labelledby="discovery-heading"
              >
                <div className="questing-overview-section-label">
                  <h3 id="discovery-heading">Discovery feed</h3>
                  <QuestingPhaseBadge blockId="discovery-planned" />
                </div>
                <p>Two sides: &ldquo;Jobs for you&rdquo; and &ldquo;Workers for you&rdquo;.</p>
                <p>
                  The workers side shows the best local workers, tuned to the job types you hire for.
                  Workers get auto-made videos from their portfolios, and can make their own or pay for
                  custom ones.
                </p>
              </article>

              <article
                className="questing-overview-phase-block questing-overview-panel"
                id="jobs-heat-map"
                aria-labelledby="heat-map-heading"
              >
                <div className="questing-overview-section-label">
                  <h3 id="heat-map-heading">{QUESTING_HEAT_MAP_LABEL}</h3>
                  <QuestingPhaseBadge blockId="jobs-heat-map" />
                </div>
                <blockquote className="questing-overview-blockquote">
                  <p>{QUESTING_HEAT_MAP_QUOTE}</p>
                  <footer>— Skyy</footer>
                </blockquote>
                <p className="questing-overview-heatmap-disclaimer">{QUESTING_HEAT_MAP_DISCLAIMER}</p>
                <QuestingHeatMapConcept />
              </article>

              <article
                className="questing-overview-phase-block questing-overview-panel"
                id="long-term-dream"
                aria-labelledby="long-term-dream-heading"
              >
                <div className="questing-overview-section-label">
                  <h3 id="long-term-dream-heading">{QUESTING_LONG_TERM_DREAM_LABEL}</h3>
                  <QuestingPhaseBadge blockId="long-term-dream" />
                </div>
                <blockquote className="questing-overview-blockquote" aria-labelledby="long-term-dream-heading">
                  {QUESTING_LONG_TERM_DREAM_QUOTE.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                  <footer>— Skyy</footer>
                </blockquote>
                <p className="questing-overview-expansion-disclaimer">{QUESTING_HEAT_MAP_DISCLAIMER}</p>
                <p className="questing-overview-starts-local">{QUESTING_STARTS_LINCOLN_LINE}</p>
                <p className="atlas-signature">
                  — Skyy, founder, <span translate="no">Sky High Infinite Techwork</span>
                </p>
              </article>
            </section>
          );
        })}

        <section
          className="questing-overview-section questing-overview-panel"
          id="follow"
          aria-labelledby="follow-heading"
        >
          <h2 id="follow-heading">Follow Questing</h2>
          <p>Want updates on Questing? Join the email list.</p>
          <QuestingWaitlistActions consentId={WAITLIST_CONSENT_ID} />
          <p style={{ marginTop: "0.85rem" }}>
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
      <h4>{title}</h4>
      <p>{body}</p>
    </div>
  );
}