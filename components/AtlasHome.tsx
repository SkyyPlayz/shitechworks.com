import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "./Nav";
import {
  MYTHOS_ROUTE,
  QUESTING_ROUTE,
  formatMythosLaunch,
  formatMythosPrice,
} from "@/lib/site";

const PRODUCTS = [
  {
    title: "Mythos Writer",
    copy: "Local-first fiction studio for Windows. One writing partner on your keys — or none.",
    href: MYTHOS_ROUTE,
    image: "/atlas/forest.webp",
    tint: "var(--atlas-tint-mythos)",
    badge: () => formatMythosLaunch(),
    meta: () => formatMythosPrice(),
  },
  {
    title: "Questing",
    copy: "Same-day work, starting in Lincoln County, WY. Details come later.",
    href: QUESTING_ROUTE,
    image: "/atlas/cave.webp",
    tint: "var(--atlas-tint-questing)",
    badge: () => "Coming later",
    meta: () => null,
  },
] as const;

export function AtlasHome() {
  return (
    <div className="atlas">
      <Nav />
      <main id="main">
        <header className="atlas-page-hero atlas-page-hero-compact">
          <div className="atlas-page-hero-media" aria-hidden="true">
            <Image
              src="/atlas/cliff.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="atlas-cover"
            />
            <div className="atlas-scrim" />
          </div>
          <div className="atlas-page-hero-inner">
            <p className="atlas-kicker">
              <span translate="no">Sky High Infinite Techwork</span>
            </p>
            <h1 className="atlas-page-title" style={{ textWrap: "balance" }}>
              We build nothing less than the best.
            </h1>
            <p className="atlas-page-lede" style={{ textWrap: "pretty" }}>
              Two products in progress — fiction tools on your machine, and local work that pays the
              same day.
            </p>
          </div>
        </header>

        <section className="atlas-strip" aria-labelledby="products-heading">
          <div className="atlas-section-inner">
            <h2 id="products-heading" className="atlas-section-title" style={{ textWrap: "balance" }}>
              Products
            </h2>
            <ul className="atlas-grid atlas-grid-products">
              {PRODUCTS.map((product) => (
                <li key={product.title}>
                  <Link
                    href={product.href}
                    className="atlas-dest"
                    style={{ "--atlas-tint": product.tint } as CSSProperties}
                  >
                    <span className="atlas-dest-img">
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        sizes="(min-width: 900px) 50vw, 100vw"
                        className="atlas-cover"
                      />
                    </span>
                    <span className="atlas-dest-body">
                      <span className="atlas-dest-meta">
                        <span className="atlas-soon">{product.badge()}</span>
                        {product.meta() ? (
                          <span className="atlas-dest-price">{product.meta()}</span>
                        ) : null}
                      </span>
                      <h3 translate="no">{product.title}</h3>
                      <p>{product.copy}</p>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="atlas-section atlas-creed" id="creed" aria-labelledby="creed-heading">
          <div className="atlas-section-inner atlas-prose atlas-prose-center">
            <h2 id="creed-heading" className="atlas-section-title" style={{ textWrap: "balance" }}>
              Creed
            </h2>
            <blockquote className="atlas-creed-quote">
              <p style={{ textWrap: "pretty" }}>
                &ldquo;Your words should live in open, portable formats. Your vault is yours — no
                one mines your creative process. Your AI co-pilot amplifies your vision; it never
                replaces it.&rdquo;
              </p>
            </blockquote>
            <p className="atlas-creed-label">The Mythos Writer creed</p>
          </div>
        </section>
      </main>
    </div>
  );
}