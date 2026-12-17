import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { RouteRedirect } from "@/components/RouteRedirect";
import { MYTHOS_PREVIEW_ROUTE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Moved — Interactive preview",
  robots: { index: false, follow: true },
};

export default function PreviewRedirectPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <RouteRedirect
          target={MYTHOS_PREVIEW_ROUTE}
          linkLabel="Continue to Mythos Writer interactive preview"
        />
      </main>
      <Footer />
    </>
  );
}