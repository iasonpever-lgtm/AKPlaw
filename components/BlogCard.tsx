import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "@/components/Logo";

/**
 * Blog-article card for "Νομικά Νέα" / "Legal Insights" — a dedicated card
 * (separate from the general-purpose CardLink used for practice areas)
 * because posts carry fields practice-area cards don't: reading time,
 * category, and keyword tags. Layout (meta row → title → excerpt → divider
 * → byline → tags) takes structural inspiration from a peer-firm blog
 * (2026-12-27 request) — colors, fonts and the photo itself stay AKP's own;
 * the only "animation" borrowed is a subtle hover zoom on the photo, not a
 * switch to illustrated/cartoon graphics.
 */
export default function BlogCard({
  href,
  title,
  blurb,
  image,
  dateLabel,
  readingTimeLabel,
  category,
  tags,
}: {
  href: string;
  title: string;
  blurb: string;
  image?: string;
  dateLabel: string;
  readingTimeLabel: string;
  category: string;
  tags: string[];
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-card border border-accent-soft/60 bg-surface shadow-sm transition-shadow hover:shadow-md focus-visible:shadow-md"
    >
      <div className="relative h-44 w-full overflow-hidden bg-bg-alt">
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-accent-soft/35 via-bg-alt to-accent-soft/10" aria-hidden="true" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="min-h-[2rem] text-xs font-semibold uppercase tracking-wide text-ink-soft">
          {dateLabel} · {readingTimeLabel}
        </p>
        <h3 className="mt-2 line-clamp-2 min-h-[3.1rem] text-lg font-bold leading-snug text-ink group-hover:text-accent">
          {title}
        </h3>
        <p className="mt-2 line-clamp-3 min-h-[3.75rem] text-sm text-ink-soft">{blurb}</p>

        <div className="mt-4 flex items-center gap-3 border-t border-accent-soft/40 pt-4">
          <LogoMark />
          <span className="text-sm font-bold text-ink">{category}</span>
        </div>

        {tags.length > 0 && (
          <p className="mt-3 text-xs font-semibold text-accent">
            {tags.map((tag) => `#${tag.replace(/\s+/g, "")}`).join(", ")}
          </p>
        )}
      </div>
    </Link>
  );
}
