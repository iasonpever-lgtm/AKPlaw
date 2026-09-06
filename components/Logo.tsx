import Link from "next/link";

// Brand mark: the "AKP" geometric monogram (concept 05 from the 2026-09 logo
// round) — a solid triangular A, a splayed K, and a P with a full round bowl —
// with the "LAW & MEDIATION" tagline centred beneath it. The whole lockup is
// one link to the home page.
//
// Colours come from the AKP palette rather than solid black: A in --accent,
// K in --ink, P in --accent-soft. Change the three `fill` values below to
// recolour.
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
        viewBox="0 0 240 128"
        className="h-[30px] w-[56px] sm:h-9 sm:w-[68px]"
        aria-hidden="true"
        focusable="false"
      >
        {/* A — solid right triangle, vertical right edge */}
        <path d="M68 8 L68 120 L2 120 Z" fill="var(--accent)" />

        {/* K — stem + two thick splayed arms meeting at the vertical centre */}
        <g stroke="var(--ink)" strokeWidth="21" strokeLinecap="butt" fill="none">
          <path d="M89 8 L89 120" />
          <path d="M98 64 L152 8" />
          <path d="M98 64 L152 120" />
        </g>

        {/* P — stem + full round bowl on the upper half */}
        <g fill="var(--accent-soft)">
          <rect x="168" y="8" width="19" height="112" />
          <path d="M187 6 A 44 44 0 0 1 187 94 Z" />
        </g>
      </svg>
      <span className="whitespace-nowrap text-[0.5rem] font-bold uppercase leading-none tracking-[0.14em] text-white sm:text-[0.56rem]">
        Law &amp; Mediation
      </span>
    </Link>
  );
}
