import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { QuestingPage } from "@/components/QuestingPage";
import { QUESTING_OVERVIEW_USE_CREAM_THEME, QUESTING_ROUTE } from "@/lib/site";

export const viewport: Viewport = QUESTING_OVERVIEW_USE_CREAM_THEME
  ? { themeColor: "#f5f0e6", colorScheme: "light" }
  : { themeColor: "#0b0d12", colorScheme: "dark" };

const description =
  "Questing is a planned local jobs app from Sky High Infinite Techwork. Overview of goals, plans, and how it is meant to work.";

export const metadata: Metadata = {
  title: "Questing",
  description,
  openGraph: {
    title: "Questing — Sky High Infinite Techwork",
    description,
    url: `https://shitechworks.com${QUESTING_ROUTE}`,
  },
  twitter: {
    card: "summary",
    title: "Questing — Sky High Infinite Techwork",
    description,
  },
};

export default function QuestingRoute() {
  return (
    <>
      <QuestingPage />
      <Footer />
    </>
  );
}