import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { MythosProductPage } from "@/components/MythosProductPage";
import { MOCKUP_SRC, MYTHOS_ROUTE } from "@/lib/site";

const description =
  "A local-first writing app for fiction. Works offline wherever possible.";

export const metadata: Metadata = {
  title: "Mythos Writer",
  description,
  twitter: {
    card: "summary_large_image",
    title: "Mythos Writer — Sky High Infinite Techwork",
    description,
    images: [MOCKUP_SRC],
  },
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