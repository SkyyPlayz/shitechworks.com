import Link from "next/link";
import { Nav } from "./Nav";
import { MYTHOS_ROUTE } from "@/lib/site";

export function MythosPreviewUnavailable() {
  return (
    <div className="atlas">
      <Nav />
      <main id="main">
        <article className="atlas-prose">
          <p className="atlas-crumb">
            <Link href={MYTHOS_ROUTE}>
              <span translate="no">Mythos Writer</span>
            </Link>
          </p>
          <h1 style={{ textWrap: "balance" }}>Interactive preview</h1>
          <p>The interactive demo isn&rsquo;t included in this preview build.</p>
          <div className="atlas-page-actions atlas-page-actions-start">
            <Link href={MYTHOS_ROUTE} className="atlas-btn atlas-btn-soft">
              Back to{" "}
              <span translate="no">Mythos Writer</span>
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}