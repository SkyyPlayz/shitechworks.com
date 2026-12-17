import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { QuestingChangelogPage } from "@/components/QuestingChangelogPage";
import { QUESTING_CHANGELOG_ROUTE } from "@/lib/site";

const description = "Release notes for Questing.";

export const metadata: Metadata = {
  title: "Changelog — Questing",
  description,
  openGraph: {
    title: "Changelog — Questing",
    description,
    url: `https://shitechworks.com${QUESTING_CHANGELOG_ROUTE}`,
  },
};

export default function QuestingChangelogRoute() {
  return (
    <>
      <Nav />
      <main id="main">
        <QuestingChangelogPage />
      </main>
      <Footer />
    </>
  );
}