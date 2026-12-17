import Link from "next/link";
import { Nav } from "./Nav";
import { QUESTING_ROUTE } from "@/lib/site";

export function QuestingPreviewPlaceholder() {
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
          <h1 style={{ textWrap: "balance" }}>Interactive preview</h1>
          <p className="atlas-page-lede">Preview coming later.</p>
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