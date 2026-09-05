import Link from "next/link";

// Full vertical brand mark: hand-drawn balance-scale glyph, "AKP" wordmark, a
// thin rule, and the "LAW & MEDIATION" tagline, stacked and centered. The
// whole lockup is one link to the home page. The icon uses `currentColor`, so
// it inherits the accent color set on `.brand`.
//
// This is the *full* mark — all four stacked elements — wherever it is used,
// including the header. The header row grows to fit it (it is a flex row with
// `items-center` and no fixed height).
//
// The tagline "Law & Mediation" is a fixed brand element: it stays in English
// on both the Greek and English site and is never translated.
//
// TODO: this full mark is too detailed to read at favicon sizes (16–32px). A
// separate icon-only reduction (just the scale glyph) will be needed for
// app/icon.tsx / favicon.ico once the mark is finalised as a vector asset.
export default function Logo({ homeHref = "/" }: { homeHref?: string }) {
  return (
    <Link
      href={homeHref}
      aria-label="AKP — Law & Mediation"
      className="flex shrink-0 flex-col items-center gap-[3px] py-1.5 text-accent"
    >
      <svg viewBox="0 0 48 48" className="h-[26px] w-[26px] sm:h-8 sm:w-8" aria-hidden="true" focusable="false">
        <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <line x1="24" y1="6" x2="24" y2="28" />
          <line x1="10" y1="12" x2="38" y2="12" />
          <path d="M10 12 Q6 20 10 24 Q14 20 10 12 Z" />
          <path d="M38 12 Q34 20 38 24 Q42 20 38 12 Z" />
          <line x1="17" y1="29" x2="31" y2="29" />
        </g>
      </svg>
      <span className="text-[0.98rem] font-extrabold leading-none tracking-[0.12em] text-accent sm:text-[1.1rem]">
        AKP
      </span>
      <span aria-hidden="true" className="h-px w-[46px] bg-accent-soft sm:w-[54px]" />
      <span className="whitespace-nowrap text-[0.5rem] font-bold uppercase leading-none tracking-[0.14em] text-white sm:text-[0.56rem]">
        Law &amp; Mediation
      </span>
    </Link>
  );
}
