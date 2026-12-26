import Image from "next/image";
import Link from "next/link";

export function CardLink({
  href,
  title,
  blurb,
  eyebrow,
  featured = false,
  image,
  number,
  learnMoreLabel = "ΑΝΑΛΥΤΙΚΑ",
}: {
  href: string;
  title: string;
  blurb: string;
  eyebrow?: string;
  featured?: boolean;
  /** Public-folder path to a practice-area photo, e.g. "/images/practice/family.jpg".
   *  Until a photo is supplied, a soft brand-tinted placeholder renders instead —
   *  never a stock gavel/scales image (see GeometricAccent for the house style). */
  image?: string;
  /** Two-digit index shown as a badge over the photo, e.g. "01". */
  number?: string;
  /** Localised "learn more" link label; defaults to Greek. Pass "LEARN MORE" on English pages. */
  learnMoreLabel?: string;
}) {
  return (
    <Link
      href={href}
      className={`group flex flex-col overflow-hidden rounded-card border bg-surface shadow-sm transition-shadow hover:shadow-md focus-visible:shadow-md ${
        featured ? "border-accent ring-1 ring-accent" : "border-accent-soft/60"
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-alt">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          // Placeholder until a real photo is supplied for this card.
          <div
            className="h-full w-full bg-gradient-to-br from-accent-soft/35 via-bg-alt to-accent-soft/10"
            aria-hidden="true"
          />
        )}
        {number && (
          <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-xs font-bold tabular-nums text-surface backdrop-blur-sm">
            {number}
          </span>
        )}
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink/70 text-surface transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        >
          ↗
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {eyebrow && <span className="text-xs font-bold uppercase tracking-wide text-accent">{eyebrow}</span>}
        <h3 className="mt-1 text-lg font-bold text-ink group-hover:text-accent">{title}</h3>
        <p className="mt-2 text-sm text-ink-soft">{blurb}</p>
        <span className="mt-4 border-t border-accent-soft/40 pt-4 text-xs font-bold uppercase tracking-wide text-accent">
          {learnMoreLabel} →
        </span>
      </div>
    </Link>
  );
}
