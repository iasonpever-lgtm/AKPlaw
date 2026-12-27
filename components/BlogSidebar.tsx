import Link from "next/link";
import type { InsightPost } from "@/content/insights";

const COPY = {
  el: {
    searchPlaceholder: "Αναζήτηση άρθρων…",
    searchLabel: "Αναζήτηση",
    recentTitle: "Πρόσφατες Δημοσιεύσεις",
  },
  en: {
    searchPlaceholder: "Search articles…",
    searchLabel: "Search",
    recentTitle: "Recent Posts",
  },
} as const;

function formatDate(iso: string, locale: "el" | "en") {
  return new Date(iso).toLocaleDateString(locale === "el" ? "el-GR" : "en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Shared blog sidebar for the "Νομικά Νέα" / "Legal Insights" pages: a
 * keyword search box (plain GET form — no client JS needed, works against
 * the index page's `?q=` filter) plus a "recent posts" list, inspired by the
 * layout convention on peer-firm blogs. Built in AKP's own palette, not
 * copied styling.
 */
export default function BlogSidebar({
  locale,
  posts,
  basePath,
  excludeSlug,
  searchQuery,
}: {
  locale: "el" | "en";
  posts: InsightPost[];
  /** "/nomika-nea" or "/en/insights" */
  basePath: string;
  /** Omit the current article from the recent-posts list on a detail page. */
  excludeSlug?: string;
  /** Pre-fill the search box, e.g. when already viewing search results. */
  searchQuery?: string;
}) {
  const t = COPY[locale];

  const recent = posts
    .filter((post) => (locale === "el" ? post.slug : post.slugEn ?? post.slug) !== excludeSlug)
    .slice()
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
    .slice(0, 5);

  return (
    <aside className="space-y-8">
      <form action={basePath} method="GET" className="flex overflow-hidden rounded-card border border-accent-soft/60 bg-surface">
        <input
          type="text"
          name="q"
          defaultValue={searchQuery}
          placeholder={t.searchPlaceholder}
          aria-label={t.searchLabel}
          className="w-full bg-transparent px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-soft"
        />
        <button
          type="submit"
          aria-label={t.searchLabel}
          className="flex items-center justify-center bg-accent-soft/20 px-4 text-accent transition-colors hover:bg-accent-soft/40"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
      </form>

      {recent.length > 0 && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wide text-accent">{t.recentTitle}</h2>
          <ul className="mt-4 space-y-4">
            {recent.map((post) => {
              const slug = locale === "el" ? post.slug : post.slugEn ?? post.slug;
              const title = locale === "el" ? post.title : post.titleEn ?? post.title;
              return (
                <li key={slug} className="border-b border-accent-soft/40 pb-4 last:border-0 last:pb-0">
                  <Link href={`${basePath}/${slug}`} className="text-sm font-semibold text-ink hover:text-accent">
                    {title}
                  </Link>
                  <p className="mt-1 text-xs text-ink-soft">{formatDate(post.publishedAt, locale)}</p>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </aside>
  );
}
