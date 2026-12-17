import type { QuestingOverviewPhase } from "@/lib/questing-overview-phases";
import {
  QUESTING_PHASE_BADGE_LABEL,
  phaseForBlock,
  phaseForInlineFeature,
} from "@/lib/questing-overview-phases";

type QuestingPhaseBadgeProps = {
  className?: string;
} & (
  | { phase: QuestingOverviewPhase; blockId?: never; featureKey?: never }
  | { blockId: string; phase?: never; featureKey?: never }
  | { featureKey: string; phase?: never; blockId?: never }
);

function resolvePhase(props: QuestingPhaseBadgeProps): QuestingOverviewPhase {
  if ("blockId" in props && props.blockId !== undefined) {
    return phaseForBlock(props.blockId);
  }
  if ("featureKey" in props && props.featureKey !== undefined) {
    return phaseForInlineFeature(props.featureKey);
  }
  if ("phase" in props && props.phase !== undefined) {
    return props.phase;
  }
  throw new Error("QuestingPhaseBadge requires phase, blockId, or featureKey");
}

export function QuestingPhaseBadge(props: QuestingPhaseBadgeProps) {
  const { className } = props;
  const phase = resolvePhase(props);
  const label = QUESTING_PHASE_BADGE_LABEL[phase];
  const phaseClass =
    phase === "beyond" ? "questing-phase-badge-beyond" : `questing-phase-badge-${phase}`;

  return (
    <span className={className ? `questing-phase-badge ${phaseClass} ${className}` : `questing-phase-badge ${phaseClass}`}>
      {label}
    </span>
  );
}