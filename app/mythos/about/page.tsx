import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { MythosAboutPage } from "@/components/MythosAboutPage";
import { MYTHOS_ABOUT_ROUTE } from "@/lib/site";

const description = "Why Skyy is building Mythos Writer — founder note from Sky High Infinite Techwork.";

export const metadata: Metadata = {
  title: "About Mythos Writer",
  description,
  openGraph: {
    title: "About Mythos Writer — Sky High Infinite Techwork",
    description,
    url: `https://shitechworks.com${MYTHOS_ABOUT_ROUTE}`,
  },
};

export default function MythosAboutRoute() {
  return (
    <>
      <MythosAboutPage />
      <Footer />
    </>
  );
}