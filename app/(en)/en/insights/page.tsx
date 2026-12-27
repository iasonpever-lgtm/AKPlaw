import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import BlogCard from "@/components/BlogCard";
import BlogSidebar from "@/components/BlogSidebar";
import { insightPosts, getReadingTimeMinutes } from "@/content/insights";

export const metadata: Metadata = {
  title: "Legal Insights",
  description: "General-information articles on family, civil and corporate law.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
}

export default function InsightsIndexPageEn({ searchParams }: { searchParams?: { q?: string } }) {
  const rawQuery = searchParams?.q?.trim() ?? "";
  const q = rawQuery.toLowerCase();
  const posts = q
    ? insightPosts.filter((post) =>
        [
          post.titleEn ?? post.title,
          post.excerptEn ?? post.excerpt,
          post.categoryEn ?? post.category,
          ...(post.tagsEn ?? post.tags),
          ...(post.bodyEn ?? post.body),
        ]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
    : insightPosts;

  return (
    <Container className="py-14 sm:py-20">
      <PageHeader
        eyebrow="Legal Insights"
        title="Articles &amp; Updates"
        lead="General-information articles — not a substitute for individualised legal advice."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_300px]">
        <div>
          {rawQuery && (
            <p className="mb-6 text-sm text-ink-soft">
              {posts.length > 0 ? `Search results for "${rawQuery}" (${posts.length})` : `No articles found for "${rawQuery}".`}
            </p>
          )}
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <BlogCard
                key={post.slugEn}
                href={`/en/insights/${post.slugEn}`}
                title={post.titleEn ?? post.title}
                blurb={post.excerptEn ?? post.excerpt}
                image={post.image}
                dateLabel={formatDate(post.publishedAt)}
                readingTimeLabel={`${getReadingTimeMinutes(post, "en")} min read`}
                category={post.categoryEn ?? post.category}
                tags={post.tagsEn ?? post.tags}
              />
            ))}
          </div>
        </div>
        <BlogSidebar locale="en" posts={insightPosts} basePath="/en/insights" searchQuery={rawQuery} />
      </div>
    </Container>
  );
}
