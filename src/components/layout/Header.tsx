import Link from "next/link";

import type { SiteSettings } from "@/types/cms";

import { Container } from "./Container";

const FALLBACK_SITE_SETTINGS: SiteSettings = {
  siteTitle: "Second Take",
  navItems: [{ label: "Films", href: "/films" }],
};

interface HeaderProps {
  settings?: SiteSettings;
}

export function Header({ settings }: HeaderProps) {
  const siteTitle = settings?.siteTitle || FALLBACK_SITE_SETTINGS.siteTitle;
  const navItems =
    settings?.navItems && settings.navItems.length > 0
      ? settings.navItems
      : FALLBACK_SITE_SETTINGS.navItems;

  return (
    <header className="w-full border-b border-hairline">
      <Container>
        <div className="flex h-14 items-center justify-between gap-4 sm:h-16 md:h-[72px]">
          <Link
            href="/"
            className="rounded-sm font-serif text-[24px] leading-none tracking-[-0.01em] whitespace-nowrap text-primary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-[26px] md:text-[28px]"
          >
            {siteTitle}
          </Link>

          <nav aria-label="Primary" className="shrink-0">
            <ul className="flex items-center gap-4 sm:gap-6">
              {navItems.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <Link
                    href={item.href}
                    className="rounded-sm font-sans text-sm font-normal whitespace-nowrap text-primary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}
