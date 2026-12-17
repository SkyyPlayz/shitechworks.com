import { AppProductSubnav } from "./AppProductSubnav";
import { Nav } from "./Nav";
import { QuestingOverview } from "./QuestingOverview";
import { WaitlistConsent } from "./WaitlistConsent";
import { QUESTING_OVERVIEW_USE_CREAM_THEME } from "@/lib/site";

export function QuestingPage() {
  const creamClass = QUESTING_OVERVIEW_USE_CREAM_THEME ? " questing-overview--cream" : "";

  return (
    <div className={`atlas${creamClass}`}>
      <Nav />
      <main id="main">
        <QuestingOverview />
        <div className="atlas-section-inner atlas-subnav-wrap">
          <AppProductSubnav product="questing" />
        </div>
      </main>
    </div>
  );
}