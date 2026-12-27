import Link from "next/link";

// Brand mark (2026-12-26 final restructure, approved via mock-up) — three
// cascading lines, each letter paired with its own word, each line
// staggered further right than the one above:
//   A  Anna
//    K  Kouroupaki
//      P  — Law Office & Mediation —
// Set in Cormorant Garamond (see lib/fonts.ts's `logoFont`, loaded as
// --font-logo / the "font-logo" Tailwind family in tailwind.config.ts),
// with a light-to-dark tonal gradient across the three big initials
// (accent-soft → accent → ink) for a sense of depth.
//
// The name and tagline are fixed brand elements: shown the same (Latin
// spelling, English tagline) on both the Greek and English site, never
// translated — flag if the name should actually show in Greek script
// (Άννα Κουρουπάκη) on the Greek pages instead.
// Compact monogram derived from the wordmark above, for spots too small for
// the full three-line lockup (e.g. a blog-card byline badge next to the
// author/category line). A rounded-square badge (wider feel than a tight
// circle) filled with the same accent gradient, solid cream lettering for
// strong contrast — a bolder, more poster-like treatment than the pale
// outlined circle this replaced.
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-soft via-accent to-ink font-logo font-bold text-surface shadow-sm ${className}`}
      aria-hidden="true"
    >
      <span className="text-[0.62em] leading-none tracking-wide">AKP</span>
    </span>
  );
}

export default function Logo({ homeHref = "/" }: { homeHref?: string }) {
  return (
    <Link
      href={homeHref}
      aria-label="AKP — Anna Kouroupaki, Law Office & Mediation"
      className="flex shrink-0 flex-col py-1 font-logo"
    >
      <span className="flex items-baseline gap-1.5">
        <span className="text-[1.5rem] leading-[0.85] text-accent-soft sm:text-[1.8rem]">A</span>
        <span className="font-sans text-[0.8rem] font-extrabold leading-none text-ink sm:text-[0.9rem]">Anna</span>
      </span>
      <span className="ml-[10px] flex items-baseline gap-1.5 sm:ml-3">
        <span className="text-[1.5rem] leading-[0.85] text-accent sm:text-[1.8rem]">K</span>
        <span className="font-sans text-[0.8rem] font-extrabold leading-none text-ink sm:text-[0.9rem]">Kouroupaki</span>
      </span>
      <span className="ml-5 flex items-baseline gap-1.5 sm:ml-6">
        <span className="text-[1.5rem] leading-[0.85] text-ink sm:text-[1.8rem]">P</span>
        <span className="whitespace-nowrap font-sans text-[0.47rem] font-bold uppercase leading-none tracking-wide text-accent sm:text-[0.54rem]">
          — Law Office &amp; Mediation —
        </span>
      </span>
    </Link>
  );
}
