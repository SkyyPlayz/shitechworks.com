import Link from "next/link";
import { Nav } from "./Nav";
import { MYTHOS_ROUTE } from "@/lib/site";

export function MythosAboutPage() {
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
          <h1 style={{ textWrap: "balance" }}>Why I&rsquo;m building Mythos Writer</h1>
          <p>
            What I set out to build is simple: a story partner you can talk to. It&rsquo;s like a
            friend who listens to you talk about your story and takes notes on everything, so none
            of it gets lost.
          </p>
          <p>
            Mythos Writer comes down to three things: your notes, your manuscript, and an AI
            assistant that ties them together.
          </p>
          <h2 style={{ textWrap: "balance" }}>How it&rsquo;s built</h2>
          <ul className="atlas-prose-list">
            <li>Every feature works offline wherever possible.</li>
            <li>Only features that truly need AI use AI.</li>
            <li>When AI is needed, local AI comes first.</li>
            <li>You choose the mode: AI Off, Local Only, or Full AI.</li>
          </ul>
          <p>Your story stays yours.</p>
          <p className="atlas-signature">
            — Skyy, founder, <span translate="no">Sky High Infinite Techwork</span>
          </p>
          <div className="atlas-page-actions atlas-page-actions-start">
            <Link href={MYTHOS_ROUTE} className="atlas-btn atlas-btn-soft">
              Back to <span translate="no">Mythos Writer</span>
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}