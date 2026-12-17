import {
  QUESTING_UPDATE_LOG_URL,
  QUESTING_WAITLIST_CTA_LABEL,
  QUESTING_WAITLIST_MAILTO,
} from "@/lib/site";

type QuestingWaitlistActionsProps = {
  consentId: string;
};

export function QuestingWaitlistActions({ consentId }: QuestingWaitlistActionsProps) {
  return (
    <div className="questing-overview-waitlist-actions atlas-page-actions atlas-page-actions-start">
      <a
        className="atlas-btn questing-overview-btn-compact"
        href={QUESTING_WAITLIST_MAILTO}
        aria-describedby={consentId}
      >
        {QUESTING_WAITLIST_CTA_LABEL}
      </a>
      {QUESTING_UPDATE_LOG_URL ? (
        <a
          className="atlas-btn atlas-btn-soft questing-overview-btn-compact"
          href={QUESTING_UPDATE_LOG_URL}
        >
          Update log
        </a>
      ) : null}
    </div>
  );
}