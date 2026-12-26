import Link from "next/link";
import type { ReactNode } from "react";

// Compact "quick service" card used in the homepage hero's right-hand column
// (2026-12-26 request, inspired by a peer firm's "digital services" grid, but
// with AKP's own existing pages rather than invented features — see
// content/nav.ts for the EL/EN consistency rule these four cards follow).
// Replaces the previous GeometricAccent decorative blob in that spot.
export function HeroQuickLink({
  href,
  icon,
  title,
  blurb,
}: {
  href: string;
  icon: ReactNode;
  title: string;
  blurb: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 rounded-2xl border border-accent-soft/60 bg-surface p-4 shadow-sm transition-shadow hover:shadow-md focus-visible:shadow-md"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft/40 text-accent">
          {icon}
        </span>
        <span
          aria-hidden="true"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/5 text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        >
          →
        </span>
      </div>
      <div>
        <p className="text-sm font-bold text-ink">{title}</p>
        <p className="mt-1 text-xs leading-snug text-ink-soft">{blurb}</p>
      </div>
    </Link>
  );
}

// Small line-icon set for the cards above — plain functional pictograms
// (calendar, envelope, document, house), never stock gavel/scales imagery,
// consistent with the house style already used by GeometricAccent.
export function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" strokeLinecap="round" />
    </svg>
  );
}

export function CalculatorIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="M8 7.5h8" strokeLinecap="round" />
      <path d="M8.25 12h.01M12 12h.01M15.75 12h.01M8.25 15.5h.01M12 15.5h.01M15.75 15.5h.01" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4.5 6.5l7.5 6 7.5-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DocumentIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <path d="M6.5 3.5h7l4 4v13a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1z" />
      <path d="M13.5 3.5v4h4M9 12.5h6M9 16h6" strokeLinecap="round" />
    </svg>
  );
}

export function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <path d="M4 10.5 12 4l8 6.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 9.5V20h12V9.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 20v-6h4v6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GuideIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <path d="M12 6.5c-1.4-1.1-3.3-1.6-5.5-1.6-.6 0-1 .4-1 1v11.6c0 .6.4 1 1 1 2.2 0 4.1.5 5.5 1.6 1.4-1.1 3.3-1.6 5.5-1.6.6 0 1-.4 1-1V5.9c0-.6-.4-1-1-1-2.2 0-4.1.5-5.5 1.6z" />
      <path d="M12 6.5v12.6" strokeLinecap="round" />
    </svg>
  );
}

export function PeopleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <circle cx="9" cy="8" r="2.75" />
      <path d="M3.75 19c0-2.9 2.35-5 5.25-5s5.25 2.1 5.25 5" strokeLinecap="round" />
      <circle cx="17" cy="9" r="2.1" />
      <path d="M15.3 14.3c2.4.2 4.2 1.9 4.4 4.4" strokeLinecap="round" />
    </svg>
  );
}

export function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <rect x="3.5" y="8" width="17" height="11.5" rx="2" />
      <path d="M8.5 8V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2" strokeLinecap="round" />
      <path d="M3.5 13h17" />
    </svg>
  );
}
