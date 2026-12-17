/**
 * Questing overview phase map — move a block by changing its `phase` only.
 * Wording lives in components and existing content constants; this file assigns phases.
 */

export type QuestingOverviewPhase = 1 | 2 | 3 | "beyond";

export const QUESTING_PHASE_SECTIONS = [
  { phase: 1 as const, title: "Phase 1", anchor: "phase-1" },
  { phase: 2 as const, title: "Phase 2", anchor: "phase-2" },
  { phase: 3 as const, title: "Phase 3", anchor: "phase-3" },
  { phase: "beyond" as const, title: "Beyond", anchor: "beyond" },
] as const;

export const QUESTING_PHASE_BADGE_LABEL: Record<QuestingOverviewPhase, string> = {
  1: "Phase 1",
  2: "Phase 2",
  3: "Phase 3",
  beyond: "Beyond",
};

/** Approved “Phase 1: launch” bullets from the phases breakdown. */
export const QUESTING_PHASE1_LAUNCH_FEATURES = [
  "Post paid jobs and unpaid help requests.",
  "Find jobs on a map and in a list.",
  "Apply, and the job poster chooses who to hire.",
  "Check in, add photo or video proof, and mark the job complete.",
  "The job poster confirms the work.",
  "Two-way ratings and one public overall score.",
  "A portfolio of finished jobs, with an export button.",
  "Payments and simple payout.",
  "Report a problem, and SOS.",
] as const;

/** Approved “Next after launch” (Phase 2). */
export const QUESTING_PHASE2_FEATURES = ["Community events and community project posts."] as const;

/** Approved “Later phases” bullets that are not expanded elsewhere in Beyond. */
export const QUESTING_PHASE3_FEATURES = [
  "Business accounts.",
  "In-app banking.",
  "Accounts for ages 16 and up, run by a parent. Launch is adults only.",
  "Opt-in games, once there is a good plan.",
] as const;

export const QUESTING_OVERVIEW_BLOCKS: { id: string; phase: QuestingOverviewPhase }[] = [
  { id: "app-preview", phase: 1 },
  { id: "problems", phase: 1 },
  { id: "why-building", phase: 1 },
  { id: "how-it-works", phase: 1 },
  { id: "different", phase: 1 },
  { id: "who", phase: 1 },
  { id: "fees", phase: 1 },
  { id: "trust", phase: 1 },
  { id: "build-lasting-partnerships", phase: 1 },
  { id: "phase-1-launch-list", phase: 1 },
  { id: "launch-area", phase: 1 },
  { id: "today", phase: 1 },
  { id: "phase-2-features", phase: 2 },
  { id: "phase-3-features", phase: 3 },
  { id: "vision-preview", phase: "beyond" },
  { id: "marketplace-barter", phase: "beyond" },
  { id: "picking-right-worker", phase: "beyond" },
  { id: "profile-work-graph", phase: "beyond" },
  { id: "social-planned", phase: "beyond" },
  { id: "discovery-planned", phase: "beyond" },
  { id: "jobs-heat-map", phase: "beyond" },
  { id: "long-term-dream", phase: "beyond" },
];

/** Inline features (inside a block) that carry their own phase badge. */
export const QUESTING_INLINE_FEATURE_PHASE: Record<string, QuestingOverviewPhase> = {
  "unpaid-help": 1,
  "trust-id-badge": 1,
  "trust-background-check": "beyond",
  "safety-basics": 1,
  "business-temp": 1,
};

const blockPhaseMap = new Map(QUESTING_OVERVIEW_BLOCKS.map((b) => [b.id, b.phase]));

export function phaseForBlock(blockId: string): QuestingOverviewPhase {
  const phase = blockPhaseMap.get(blockId);
  if (phase === undefined) {
    throw new Error(`Unknown questing overview block: ${blockId}`);
  }
  return phase;
}

export function phaseForInlineFeature(featureKey: string): QuestingOverviewPhase {
  const phase = QUESTING_INLINE_FEATURE_PHASE[featureKey];
  if (phase === undefined) {
    throw new Error(`Unknown questing inline feature: ${featureKey}`);
  }
  return phase;
}