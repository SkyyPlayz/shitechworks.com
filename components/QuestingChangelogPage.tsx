import Link from "next/link";
import { QUESTING_ROUTE } from "@/lib/site";

export function QuestingChangelogPage() {
  return (
    <article className="atlas-prose">
      <p className="atlas-crumb">
        <Link href={QUESTING_ROUTE}>
          <span translate="no">Questing</span>
        </Link>
      </p>
      <h1 style={{ textWrap: "balance" }}>Changelog</h1>
      <p className="atlas-page-lede">No releases yet.</p>
    </article>
  );
}