import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { QuestingPage } from "@/components/QuestingPage";
import { QUESTING_ROUTE } from "@/lib/site";

const description = "Questing — coming later from Sky High Infinite Techwork. Email for updates.";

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