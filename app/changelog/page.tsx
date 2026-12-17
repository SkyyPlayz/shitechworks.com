import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { RouteRedirect } from "@/components/RouteRedirect";
import { MYTHOS_CHANGELOG_ROUTE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Moved — Changelog",
  robots: { index: false, follow: true },
};

export default function ChangelogRedirectPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <RouteRedirect
          target={MYTHOS_CHANGELOG_ROUTE}
          linkLabel="Continue to Mythos Writer changelog"
        />
      </main>
      <Footer />
    </>
  );
}