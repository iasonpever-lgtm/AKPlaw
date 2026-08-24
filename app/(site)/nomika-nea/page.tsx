import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import { insightPosts } from "@/content/insights";

export const metadata: Metadata = {
  title: "Νομικά Νέα",
  description: "Άρθρα γενικής ενημέρωσης σε θέματα οικογενειακού, αστικού και εταιρικού δικαίου.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("el-GR", { year: "numeric", month: "long", day: "numeric" });
}

export default function InsightsIndexPage() {
  return (
    <Container className="py-14 sm:py-20">
      <PageHeader eyebrow="Νομικά Νέα" title="Άρθρα &amp; Ενημέρωση" lead="Άρθρα γενικής ενημέρωσης — όχι υποκατάστατο εξατομικευμένης νομικής συμβουλής." />

      <div className="mt-10 space-y-6">
        {insightPosts.map((post) => (
          <article key={post.slug} className="rounded-card border border-accent-soft/60 bg-surface p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{formatDate(post.publishedAt)}</p>
            <h2 className="mt-1 text-xl font-bold text-ink">
              <Link href={`/nomika-nea/${post.slug}`} className="hover:text-accent hover:underline">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm text-ink-soft">{post.excerpt}</p>
            <Link href={`/nomika-nea/${post.slug}`} className="mt-3 inline-block text-sm font-semibold text-accent hover:underline">
              Διαβάστε περισσότερα →
            </Link>
          </article>
        ))}
      </div>
    </Container>
  );
}
