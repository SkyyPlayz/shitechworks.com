import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { MythosPreviewUnavailable } from "@/components/MythosPreviewUnavailable";
import { Nav } from "@/components/Nav";
import { PreviewStudio } from "@/components/PreviewStudio";
import { MYTHOS_PREVIEW_ROUTE, mythosPreviewDemoEnabled } from "@/lib/site";

const description =
  "An interactive Liquid Neon design preview of Mythos Writer. Concept chrome — not the shipping desktop app.";

export const metadata: Metadata = {
  title: "Interactive Preview — Mythos Writer",
  description,
  openGraph: {
    title: "Interactive Preview — Mythos Writer",
    description,
    url: `https://shitechworks.com${MYTHOS_PREVIEW_ROUTE}`,
  },
};

export default function MythosPreviewPage() {
  if (!mythosPreviewDemoEnabled()) {
    return (
      <>
        <MythosPreviewUnavailable />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Nav />
      <main id="main">
        <PreviewStudio />
      </main>
      <Footer />
    </>
  );
}