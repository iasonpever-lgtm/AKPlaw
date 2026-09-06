import Link from "next/link";

// Brand mark: the "AKP" monogram (concept 03, 2026-09 logo round) — bold
// blocky letterforms sliced by parallel diagonal "stencil" cuts — with the
// "LAW & MEDIATION" tagline centred beneath it. The whole lockup is one link
// to the home page.
//
// Palette: the letters in --accent; the slices are a transparent mask, so
// the dark ground shows through them. Change the `fill` on the masked group
// to recolour.
//
// The tagline "Law & Mediation" is a fixed brand element: it stays in English
// on both the Greek and English site and is never translated.
//
// TODO: for app/icon.tsx / favicon.ico, use the monogram alone (drop the
// tagline).
export default function Logo({ homeHref = "/" }: { homeHref?: string }) {
  return (
    <Link
      href={homeHref}
      aria-label="AKP — Law & Mediation"
      className="flex shrink-0 flex-col items-center gap-[5px] py-1.5"
    >
      <svg
        viewBox="0 0 236 128"
        className="h-[30px] w-[55px] sm:h-9 sm:w-[66px]"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <mask id="akp-stencil">
            <rect x="-20" y="-20" width="276" height="168" fill="#fff" />
            {/* parallel diagonal slices — black = cut away. Placed to read
                as cuts through the bold forms without breaking legibility. */}
            <g fill="#000">
              <path d="M40 -10 L49 -10 L27 138 L18 138 Z" />
              <path d="M128 -10 L137 -10 L115 138 L106 138 Z" />
              <path d="M206 -10 L215 -10 L193 138 L184 138 Z" />
            </g>
          </mask>
        </defs>

        <g mask="url(#akp-stencil)" fill="var(--accent)">
          {/* A — solid wedge, vertical right edge */}
          <path d="M62 8 L62 120 L2 120 Z" />

          {/* K — blocky stem + two splayed wedge arms */}
          <rect x="76" y="8" width="22" height="112" />
          <path d="M98 74 L98 48 L150 8 L150 34 Z" />
          <path d="M98 54 L98 80 L150 120 L150 94 Z" />

          {/* P — blocky stem + solid bowl */}
          <rect x="166" y="8" width="22" height="112" />
          <path d="M188 8 A 41 41 0 0 1 188 90 Z" />
        </g>
      </svg>
      <span className="whitespace-nowrap text-[0.5rem] font-bold uppercase leading-none tracking-[0.14em] text-accent sm:text-[0.56rem]">
        Law &amp; Mediation
      </span>
    </Link>
  );
}
