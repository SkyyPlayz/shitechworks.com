import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { QuestingPreviewPlaceholder } from "@/components/QuestingPreviewPlaceholder";
import { QUESTING_PREVIEW_ROUTE } from "@/lib/site";

const description = "Interactive preview for Questing.";

export const metadata: Metadata = {
  title: "Interactive Preview — Questing",
  description,
  openGraph: {
    title: "Interactive Preview — Questing",
    description,
    url: `https://shitechworks.com${QUESTING_PREVIEW_ROUTE}`,
  },
};

export default function QuestingPreviewRoute() {
  return (
    <>
      <QuestingPreviewPlaceholder />
      <Footer />
    </>
  );
}