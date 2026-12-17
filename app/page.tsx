import type { Metadata } from "next";
import { AtlasHome } from "@/components/AtlasHome";
import { Footer } from "@/components/Footer";

const description =
  "Sky High Infinite Techwork — Mythos Writer and Questing are in progress.";

export const metadata: Metadata = {
  title: { absolute: "Sky High Infinite Techwork" },
  description,
  openGraph: {
    title: "Sky High Infinite Techwork",
    description,
    url: "https://shitechworks.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sky High Infinite Techwork",
    description,
  },
};

export default function Home() {
  return (
    <>
      <AtlasHome />
      <Footer />
    </>
  );
}