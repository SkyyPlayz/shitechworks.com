type QuestingPlannedBadgeProps = {
  className?: string;
};

export function QuestingPlannedBadge({ className }: QuestingPlannedBadgeProps) {
  return (
    <span className={className ? `questing-planned ${className}` : "questing-planned"}>Planned</span>
  );
}