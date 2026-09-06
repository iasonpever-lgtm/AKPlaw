"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/content/nav";
import { getEquivalentPath } from "@/lib/locale-paths";
import { useFitNav } from "@/lib/useFitNav";
import Logo from "./Logo";
import LocaleSwitch from "./LocaleSwitch";

type Labels = {
  home: string;
  menu: string;
  close: string;
  bookConsultation: string;
  submenu: (label: string) => string;
};

const EL_LABELS: Labels = {
  home: "Αρχική",
  menu: "Μενού",
  close: "Κλείσιμο",
  bookConsultation: "Κλείστε Ραντεβού",
  submenu: (l) => `${l} — υπομενού`,
};

const EN_LABELS: Labels = {
  home: "Home",
  menu: "Menu",
  close: "Close",
  bookConsultation: "Book an Appointment",
  submenu: (l) => `${l} — submenu`,
};

// Top-level nav link + dropdown caret sizing (.nav-link / .nav-caret) lives
// in globals.css and flows through the --nav-scale custom property, set by
// useFitNav on the <ul>, so the whole nav shrinks uniformly rather than
// wrapping.
const NAV_LINK = "nav-link text-ink hover:text-accent focus-visible:text-accent";
const NAV_CARET = "nav-caret text-ink hover:text-accent focus-visible:text-accent";

export default function Header({
  nav,
  locale = "el",
  homeHref = "/",
  contactHref = "/epikoinonia",
}: {
  nav: NavItem[];
  locale?: "el" | "en";
  homeHref?: string;
  contactHref?: string;
}) {
  const labels = locale === "en" ? EN_LABELS : EL_LABELS;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useFitNav<HTMLUListElement>();
  const pathname = usePathname() || homeHref;
  const equivalentPath = getEquivalentPath(pathname, locale);
  const elHref = locale === "el" ? pathname : equivalentPath;
  const enHref = locale === "en" ? pathname : equivalentPath;

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenIndex(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  function openMenu(i: number) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenIndex(i);
  }
  function scheduleClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenIndex(null), 150);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-accent-soft/60 bg-bg/95 backdrop-blur supports-[backdrop-filter]:bg-bg/80">
      <a href="#main-content" className="skip-link">
        {locale === "en" ? "Skip to content" : "Μετάβαση στο περιεχόμενο"}
      </a>
      {/* Same container as every page section (max-w-content + matching
          padding) so the logo and nav align with the content below. */}
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-10">
        <Logo homeHref={homeHref} />

        <nav aria-label={locale === "en" ? "Primary" : "Κύρια πλοήγηση"} className="hidden min-w-0 flex-1 lg:block">
          {/* "Home" is dropped from the desktop bar — the logo is the home
              link. It stays in the mobile menu below. */}
          <ul ref={navRef} className="nav-gap flex flex-nowrap items-center justify-end">
            {nav
              .filter((item) => item.href !== homeHref)
              .map((item, i) => (
              <li
                key={item.href}
                className="relative shrink-0"
                onMouseEnter={() => item.children && openMenu(i)}
                onMouseLeave={() => item.children && scheduleClose()}
              >
                {item.children ? (
                  <>
                    <div className="flex items-center">
                      <Link href={item.href} className={NAV_LINK}>
                        {item.short ?? item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={openIndex === i}
                        aria-label={labels.submenu(item.label)}
                        onClick={() => setOpenIndex(openIndex === i ? null : i)}
                        className={NAV_CARET}
                      >
                        <span aria-hidden="true">▾</span>
                      </button>
                    </div>
                    {openIndex === i && (
                      <div className="absolute right-0 top-full w-72 rounded-card border border-accent-soft/60 bg-surface p-2 shadow-lg">
                        <ul>
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="block rounded-md px-3.5 py-2.5 text-[0.93rem] text-ink hover:bg-bg-alt hover:text-accent"
                                onClick={() => setOpenIndex(null)}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                ) : (
                  <Link href={item.href} className={NAV_LINK}>
                    {item.short ?? item.label}
                  </Link>
                )}
              </li>
            ))}
            <li className="shrink-0 pl-2">
              <LocaleSwitch locale={locale} elHref={elHref} enHref={enHref} />
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Header CTA drops out below ~1560px so the 9-item nav keeps its
              width there (the CTA is still in the hero, every page footer,
              and — under lg — the mobile menu). */}
          <Link
            href={contactHref}
            className="hidden rounded-full bg-accent px-5 py-2.5 text-[0.95rem] font-semibold text-surface hover:opacity-90 min-[1560px]:inline-block"
          >
            {labels.bookConsultation}
          </Link>
          <button
            type="button"
            className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-accent-soft text-[1.05rem] text-ink lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span aria-hidden="true">{mobileOpen ? "✕" : "☰"}</span>
            <span className="sr-only">{mobileOpen ? labels.close : labels.menu}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label={locale === "en" ? "Primary" : "Κύρια πλοήγηση"}
          className="border-t border-accent-soft/60 bg-bg lg:hidden"
        >
          <ul className="mx-auto max-w-content divide-y divide-accent-soft/30 px-4 py-2 sm:px-6 lg:px-10">
            {nav.map((item) => (
              <li key={item.href} className="py-2">
                <Link
                  href={item.href}
                  className="block py-1 text-base font-semibold text-ink"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="ml-3 mt-1 space-y-1 border-l border-accent-soft/40 pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block py-1 text-sm text-ink-soft hover:text-accent"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="py-3">
              <LocaleSwitch locale={locale} elHref={elHref} enHref={enHref} />
            </li>
            <li className="py-3">
              <Link
                href={contactHref}
                className="block rounded-full bg-accent px-4 py-2 text-center text-sm font-semibold text-surface"
                onClick={() => setMobileOpen(false)}
              >
                {labels.bookConsultation}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
