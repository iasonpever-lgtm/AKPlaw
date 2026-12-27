import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import BlogCard from "@/components/BlogCard";
import BlogSidebar from "@/components/BlogSidebar";
import { insightPosts, getReadingTimeMinutes } from "@/content/insights";

export const metadata: Metadata = {
  title: "Νομικά Νέα",
  description: "Άρθρα γενικής ενημέρωσης σε θέματα οικογενειακού, αστικού και εταιρικού δικαίου.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("el-GR", { year: "numeric", month: "long", day: "numeric" });
}

export default function InsightsIndexPage({ searchParams }: { searchParams?: { q?: string } }) {
  const rawQuery = searchParams?.q?.trim() ?? "";
  const q = rawQuery.toLowerCase();
  const posts = q
    ? insightPosts.filter((post) =>
        [post.title, post.excerpt, post.category, ...post.tags, ...post.body].join(" ").toLowerCase().includes(q)
      )
    : insightPosts;

  return (
    <Container className="py-14 sm:py-20">
      <PageHeader eyebrow="Νομικά Νέα" title="Άρθρα &amp; Ενημέρωση" lead="Άρθρα γενικής ενημέρωσης — όχι υποκατάστατο εξατομικευμένης νομικής συμβουλής." />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_300px]">
        <div>
          {rawQuery && (
            <p className="mb-6 text-sm text-ink-soft">
              {posts.length > 0
                ? `Αποτελέσματα αναζήτησης για «${rawQuery}» (${posts.length})`
                : `Δεν βρέθηκαν άρθρα για «${rawQuery}».`}
            </p>
          )}
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <BlogCard
                key={post.slug}
                href={`/nomika-nea/${post.slug}`}
                title={post.title}
                blurb={post.excerpt}
                image={post.image}
                dateLabel={formatDate(post.publishedAt)}
                readingTimeLabel={`${getReadingTimeMinutes(post, "el")}′ χρόνος ανάγνωσης`}
                category={post.category}
                tags={post.tags}
              />
            ))}
          </div>
        </div>
        <BlogSidebar locale="el" posts={insightPosts} basePath="/nomika-nea" searchQuery={rawQuery} />
      </div>
    </Container>
  );
}
