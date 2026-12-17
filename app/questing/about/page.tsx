import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { QuestingAboutPage } from "@/components/QuestingAboutPage";
import { QUESTING_ABOUT_ROUTE } from "@/lib/site";

const description =
  "About Questing — same-day work starting in Lincoln County, WY. Founder note from Sky High Infinite Techwork.";

export const metadata: Metadata = {
  title: "About Questing",
  description,
  openGraph: {
    title: "About Questing — Sky High Infinite Techwork",
    description,
    url: `https://shitechworks.com${QUESTING_ABOUT_ROUTE}`,
  },
};

export default function QuestingAboutRoute() {
  return (
    <>
      <QuestingAboutPage />
      <Footer />
    </>
  );
}