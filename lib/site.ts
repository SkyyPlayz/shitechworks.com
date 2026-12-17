import { CONTACT_EMAIL, LEGAL_LINKS } from "./legal";

export const WAITLIST_MAILTO = `mailto:${CONTACT_EMAIL}?subject=Mythos%20Writer%20waitlist`;
export const WAITLIST_CTA_LABEL = "Email me with updates";

export const QUESTING_WAITLIST_MAILTO = `mailto:${CONTACT_EMAIL}?subject=Questing%20updates`;
export const QUESTING_WAITLIST_CTA_LABEL = "Email me with updates";

/** Set when a public update log exists; until then the Update log button is hidden. */
export const QUESTING_UPDATE_LOG_URL: string | null = null;

/** Skyy-approved mission lines (Dec 17, 2026). */
export const QUESTING_MISSION_LINE = "Find work anywhere. Get paid the same day." as const;
export const QUESTING_MISSION_SUBLINE =
  "Automatically build a portfolio of proof as you work." as const;

/** Flip to true and import `./questing-overview-cream.css` in `app/layout.tsx` for cream rollback. */
export const QUESTING_OVERVIEW_USE_CREAM_THEME = false;

export { QUESTING_PLATFORM_LINE } from "./questing-overview-content";

// PENDING SKYY — payments wording (no escrow; confirm then pay)
export const QUESTING_COPY_PAYMENTS_CONFIRM =
  "The job poster reviews the proof and confirms the work. Pay is released when the job is confirmed.";

/** Phase 1 — ID verified badge on profiles (not available yet). */
export const QUESTING_COPY_TRUST_ID_BADGE =
  "An ID verified badge on profiles, coming in phase 1. Not available yet.";

/** Beyond — background checks for workers (not available yet). */
export const QUESTING_COPY_TRUST_BACKGROUND_CHECK =
  "Background checks for workers. Not available yet.";

// PENDING SKYY — proof rule: poster sets requirements per job
export const QUESTING_COPY_PROOF_RULE =
  "Every finished job includes photo or video proof. The job poster sets what proof each job needs. Before-and-after photos are recommended.";

// PENDING SKYY — business accounts / temp work timing
export const QUESTING_COPY_BUSINESS_TEMP =
  "Same-day fill-ins, such as a store that is short a worker, and longer temp jobs.";

/** Skyy-approved fees copy (Dec 17, 2026). No other fee numbers on the overview. */
export const QUESTING_COPY_FEES_EXACT =
  "Questing charges 10% when a job is done. Workers pay nothing to look for work or apply. Lower rates are planned for big jobs and for workers who work consistently.";

/** ISO date when launch is confirmed; null until then. */
export const MYTHOS_LAUNCH_DATE: string | null = null;
/** Shown when {@link MYTHOS_LAUNCH_DATE} is null. */
export const MYTHOS_LAUNCH_LABEL = "Coming soon";
export const MYTHOS_PRICE_USD = 44.44;

export const MYTHOS_ROUTE = "/mythos/";
export const MYTHOS_ABOUT_ROUTE = "/mythos/about/";
export const MYTHOS_CHANGELOG_ROUTE = "/mythos/changelog/";
export const MYTHOS_PREVIEW_ROUTE = "/mythos/preview/";
export const QUESTING_ROUTE = "/questing/";
export const QUESTING_ABOUT_ROUTE = "/questing/about/";
export const QUESTING_CHANGELOG_ROUTE = "/questing/changelog/";
export const QUESTING_PREVIEW_ROUTE = "/questing/preview/";
export const ABOUT_ROUTE = "/about/";

/** @deprecated Use {@link MYTHOS_PREVIEW_ROUTE}. Kept for old links; `/preview/` redirects. */
export const PREVIEW_ROUTE = "/preview/";
/** @deprecated Use {@link MYTHOS_CHANGELOG_ROUTE}. Kept for old links; `/changelog/` redirects. */
export const CHANGELOG_ROUTE = "/changelog/";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const launchDateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
});

export function formatMythosPrice(): string {
  return priceFormatter.format(MYTHOS_PRICE_USD);
}

export function formatMythosLaunch(): string {
  if (MYTHOS_LAUNCH_DATE) {
    return launchDateFormatter.format(new Date(MYTHOS_LAUNCH_DATE));
  }
  return MYTHOS_LAUNCH_LABEL;
}

export const MOCKUP_SRC = "/screenshots/mockup/mythos-writer-liquid-neon-2752x1152.png";
export const MOCKUP_SRC_2X = "/screenshots/mockup/mythos-writer-liquid-neon-5504x2304.png";
/** Raw bundled Mythos Writer design preview (self-unpacking HTML). */
export const PREVIEW_MOCKUP_HREF = "/mythos/previews/mythos-writer-design.html";
export const STORE_ROUTE = "/store/";

export function mythosPreviewDemoEnabled(): boolean {
  return process.env.NEXT_PUBLIC_MYTHOS_PREVIEW_DEMO !== "0";
}
export const SUPPORT_ROUTE = "/support/";
export const SUPPORT_CONTACT_ROUTE = "/support/contact/";
export const SUPPORT_BILLING_ROUTE = "/support/billing/";
export const SUPPORT_FAQ_ROUTE = "/support/faq/";
export const SUPPORT_INSTALL_ROUTE = "/support/install/";

/** Support index lists only routes that exist. */
export const SUPPORT_LINKS = [
  { href: SUPPORT_CONTACT_ROUTE, label: "Contact support" },
  { href: SUPPORT_BILLING_ROUTE, label: "Billing and refunds" },
  { href: SUPPORT_FAQ_ROUTE, label: "FAQ" },
  { href: SUPPORT_INSTALL_ROUTE, label: "Install" },
] as const;

export type SupportSlug = "index" | "contact" | "billing" | "faq" | "install";

export type NavLink = {
  href: string;
  label: string;
};

/** Shared header. Store, support, and legal stay out of the nav. */
export const HOME_NAV_LINKS: NavLink[] = [
  { href: MYTHOS_ROUTE, label: "Mythos Writer" },
  { href: QUESTING_ROUTE, label: "Questing" },
  { href: ABOUT_ROUTE, label: "About" },
];

export const NAV_LINKS: NavLink[] = [...HOME_NAV_LINKS];

/** Planned sales channels only — no live listing URLs exist yet. */
export const PLANNED_STOREFRONTS = [
  {
    name: "This website",
    detail: "When Mythos Writer ships, you will be able to get it here.",
    plannedListPrice: "$44.44",
  },
  {
    name: "Microsoft Store",
    detail: "A planned listing. Nothing is live yet.",
    plannedListPrice: "$53.99",
  },
  {
    name: "Steam",
    detail: "A planned listing. Nothing is live yet.",
    plannedListPrice: "$65.99",
  },
  {
    name: "Apple App Store",
    detail: "Planned when the Mac build ships. Nothing is live yet.",
    plannedListPrice: "$53.99",
  },
] as const;

export const FOOTER_COLUMNS = [
  {
    heading: "Mythos Writer",
    links: [
      { label: "Overview", href: MYTHOS_ROUTE },
      { label: "About", href: MYTHOS_ABOUT_ROUTE },
      { label: "Changelog", href: MYTHOS_CHANGELOG_ROUTE },
      { label: "Interactive preview", href: MYTHOS_PREVIEW_ROUTE },
    ],
  },
  {
    heading: "Questing",
    links: [
      { label: "Overview", href: QUESTING_ROUTE },
      { label: "About", href: QUESTING_ABOUT_ROUTE },
      { label: "Changelog", href: QUESTING_CHANGELOG_ROUTE },
      { label: "Interactive preview", href: QUESTING_PREVIEW_ROUTE },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: ABOUT_ROUTE },
      { label: "Support", href: SUPPORT_ROUTE },
      { label: "FAQ", href: SUPPORT_FAQ_ROUTE },
      { label: "Contact", href: SUPPORT_CONTACT_ROUTE },
      ...LEGAL_LINKS.map((link) => ({ label: link.label, href: link.href })),
    ],
  },
] as const;