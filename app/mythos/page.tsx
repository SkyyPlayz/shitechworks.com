import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { MythosProductPage } from "@/components/MythosProductPage";
import { MOCKUP_SRC, MYTHOS_ROUTE } from "@/lib/site";

const description =
  "Mythos Writer is a local-first Windows fiction studio — offline where possible, optional AI, one writing partner. Coming soon.";

export const metadata: Metadata = {
  title: "Mythos Writer",
  description,
  openGraph: {
    title: "Mythos Writer — Sky High Infinite Techwork",
    description,
    url: `https://shitechworks.com${MYTHOS_ROUTE}`,
    images: [
      {
        url: MOCKUP_SRC,
        width: 2752,
        height: 1152,
        alt: "Mythos Writer Liquid Neon design mockup",
      },
    ],
  },
};

export default function MythosPage() {
  return (
    <>
      <MythosProductPage />
      <Footer />
    </>
  );
}