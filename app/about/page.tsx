import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { CompanyAboutPage } from "@/components/CompanyAboutPage";
import { ABOUT_ROUTE } from "@/lib/site";

const description = "Two products in progress: Mythos Writer and Questing.";

export const metadata: Metadata = {
  title: "About — Sky High Infinite Techwork",
  description,
  openGraph: {
    title: "About — Sky High Infinite Techwork",
    description,
    url: `https://shitechworks.com${ABOUT_ROUTE}`,
  },
  twitter: {
    card: "summary",
    title: "About — Sky High Infinite Techwork",
    description,
  },
};

export default function AboutPage() {
  return (
    <>
      <CompanyAboutPage />
      <Footer />
    </>
  );
}