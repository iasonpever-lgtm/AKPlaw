import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import { insightPosts } from "@/content/insights";

export const metadata: Metadata = {
  title: "Legal Insights",
  description: "General-information articles on family, civil and corporate law.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
}

export default function InsightsIndexPageEn() {
  return (
    <Container className="py-14 sm:py-20">
      <PageHeader
        eyebrow="Legal Insights"
        title="Articles &amp; Updates"
        lead="General-information articles — not a substitute for individualised legal advice."
      />

      <div className="mt-10 space-y-6">
        {insightPosts.map((post) => (
          <article key={post.slugEn} className="rounded-card border border-accent-soft/60 bg-surface p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{formatDate(post.publishedAt)}</p>
            <h2 className="mt-1 text-xl font-bold text-ink">
              <Link href={`/en/insights/${post.slugEn}`} className="hover:text-accent hover:underline">
                {post.titleEn}
              </Link>
            </h2>
            <p className="mt-2 text-sm text-ink-soft">{post.excerptEn}</p>
            <Link href={`/en/insights/${post.slugEn}`} className="mt-3 inline-block text-sm font-semibold text-accent hover:underline">
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </Container>
  );
}
