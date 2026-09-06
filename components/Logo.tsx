import Link from "next/link";

// Brand mark: the "AKP" monogram (based on concept 05, 2026-09 logo round)
// drawn as a single consistent line weight rather than heavy solid blocks —
// A with a crossbar, a splayed K, and a P with a proper letter bowl — with
// the "LAW & MEDIATION" tagline centred beneath it. The whole lockup is one
// link to the home page.
//
// Monochrome in --ink (a restrained near-white on the dark ground); the
// tagline carries the single accent touch.
//
// The tagline "Law & Mediation" is a fixed brand element: it stays in English
// on both the Greek and English site and is never translated.
//
// TODO: for app/icon.tsx / favicon.ico, use the monogram alone (drop the
// tagline) — it already reads at small sizes.
export default function Logo({ homeHref = "/" }: { homeHref?: string }) {
  return (
    <Link
      href={homeHref}
      aria-label="AKP — Law & Mediation"
      className="flex shrink-0 flex-col items-center gap-[5px] py-1.5"
    >
      <svg
        viewBox="0 0 200 128"
        className="h-[30px] w-[47px] sm:h-9 sm:w-[56px]"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="13"
        strokeLinecap="butt"
        strokeLinejoin="round"
      >
        {/* A — left diagonal, vertical right leg, crossbar */}
        <path d="M8 118 L52 12 L52 118" />
        <path d="M24 70 H52" />

        {/* K — stem + two splayed arms meeting at the vertical centre */}
        <path d="M76 10 V118" />
        <path d="M76 64 L122 10" />
        <path d="M76 64 L122 118" />

        {/* P — stem + bowl */}
        <path d="M152 118 V10" />
        <path d="M152 10 A 31 31 0 0 1 152 72" />
      </svg>
      <span className="whitespace-nowrap text-[0.5rem] font-bold uppercase leading-none tracking-[0.14em] text-accent sm:text-[0.56rem]">
        Law &amp; Mediation
      </span>
    </Link>
  );
}
