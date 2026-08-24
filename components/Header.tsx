"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/content/nav";
import { getEquivalentPath } from "@/lib/locale-paths";
import ThemeToggle from "./ThemeToggle";
import LocaleSwitch from "./LocaleSwitch";

type Labels = {
  home: string;
  menu: string;
  close: string;
  bookConsultation: string;
  themeLight: string;
  themeDark: string;
};

const EL_LABELS: Labels = {
  home: "Αρχική",
  menu: "Μενού",
  close: "Κλείσιμο",
  bookConsultation: "Κλείστε Ραντεβού",
  themeLight: "Φωτεινό θέμα",
  themeDark: "Σκοτεινό θέμα",
};

const EN_LABELS: Labels = {
  home: "Home",
  menu: "Menu",
  close: "Close",
  bookConsultation: "Book a Consultation",
  themeLight: "Light theme",
  themeDark: "Dark theme",
};

export default function Header({
  nav,
  locale = "el",
  homeHref = "/",
  contactHref = "/epikoinonia",
  brandName = "AKP Law",
}: {
  nav: NavItem[];
  locale?: "el" | "en";
  homeHref?: string;
  contactHref?: string;
  brandName?: string;
}) {
  const labels = locale === "en" ? EN_LABELS : EL_LABELS;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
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
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href={homeHref} className="flex items-center gap-2 shrink-0">
          <span className="text-lg font-extrabold tracking-tight text-ink sm:text-xl">{brandName}</span>
        </Link>

        <nav aria-label={locale === "en" ? "Primary" : "Κύρια πλοήγηση"} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item, i) => (
              <li key={item.href} className="relative" onMouseEnter={() => item.children && openMenu(i)} onMouseLeave={() => item.children && scheduleClose()}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={openIndex === i}
                      onClick={() => setOpenIndex(openIndex === i ? null : i)}
                      className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-ink hover:text-accent focus-visible:text-accent"
                    >
                      {item.label}
                      <span aria-hidden="true" className="text-xs">▾</span>
                    </button>
                    {openIndex === i && (
                      <div className="absolute left-0 top-full w-72 rounded-card border border-accent-soft/60 bg-surface p-2 shadow-lg">
                        <Link
                          href={item.href}
                          className="block rounded-md px-3 py-2 text-sm font-semibold text-accent hover:bg-bg-alt"
                          onClick={() => setOpenIndex(null)}
                        >
                          {locale === "en" ? "Overview" : "Επισκόπηση ενότητας"}
                        </Link>
                        <ul className="mt-1 border-t border-accent-soft/40 pt-1">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="block rounded-md px-3 py-2 text-sm text-ink hover:bg-bg-alt hover:text-accent"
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
                  <Link href={item.href} className="block rounded-md px-3 py-2 text-sm font-semibold text-ink hover:text-accent">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitch locale={locale} elHref={elHref} enHref={enHref} />
          <ThemeToggle labels={{ light: labels.themeLight, dark: labels.themeDark }} />
          <Link
            href={contactHref}
            className="hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-surface hover:opacity-90 sm:inline-block"
          >
            {labels.bookConsultation}
          </Link>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-accent-soft text-ink lg:hidden"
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
        <nav id="mobile-nav" aria-label={locale === "en" ? "Primary" : "Κύρια πλοήγηση"} className="border-t border-accent-soft/60 bg-bg lg:hidden">
          <ul className="mx-auto max-w-content divide-y divide-accent-soft/30 px-4 py-2 sm:px-6">
            {nav.map((item) => (
              <li key={item.href} className="py-2">
                <Link href={item.href} className="block py-1 text-base font-semibold text-ink" onClick={() => setMobileOpen(false)}>
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="ml-3 mt-1 space-y-1 border-l border-accent-soft/40 pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="block py-1 text-sm text-ink-soft hover:text-accent" onClick={() => setMobileOpen(false)}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="py-3">
              <Link href={contactHref} className="block rounded-full bg-accent px-4 py-2 text-center text-sm font-semibold text-surface" onClick={() => setMobileOpen(false)}>
                {labels.bookConsultation}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
