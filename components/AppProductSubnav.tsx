import Link from "next/link";
import {
  MYTHOS_CHANGELOG_ROUTE,
  MYTHOS_PREVIEW_ROUTE,
  QUESTING_CHANGELOG_ROUTE,
  QUESTING_PREVIEW_ROUTE,
} from "@/lib/site";

const LINKS = {
  mythos: [
    { href: MYTHOS_CHANGELOG_ROUTE, label: "Changelog" },
    { href: MYTHOS_PREVIEW_ROUTE, label: "Interactive preview" },
  ],
  questing: [
    { href: QUESTING_CHANGELOG_ROUTE, label: "Changelog" },
    { href: QUESTING_PREVIEW_ROUTE, label: "Interactive preview" },
  ],
} as const;

type AppProductSubnavProps = {
  product: keyof typeof LINKS;
  id?: string;
};

export function AppProductSubnav({ product, id = "app-subnav" }: AppProductSubnavProps) {
  const links = LINKS[product];
  return (
    <nav className="atlas-subnav" aria-labelledby={id}>
      <p id={id} className="atlas-subnav-label">
        Explore
      </p>
      <ul className="atlas-subnav-list">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="atlas-subnav-card">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}