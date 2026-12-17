import { AppProductSubnav } from "./AppProductSubnav";
import { Nav } from "./Nav";
import { QuestingOverview } from "./QuestingOverview";

export function QuestingPage() {
  return (
    <div className="atlas">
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