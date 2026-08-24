import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import CTASection from "@/components/CTASection";
import { insightPosts, getInsightPost } from "@/content/insights";

export function generateStaticParams() {
  return insightPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getInsightPost(params.slug);
  if (!post) return {};
  return {
    title: post.seoTitle ?? post.title,
    description: post.metaDescription,
    openGraph: { title: post.seoTitle ?? post.title, description: post.metaDescription, type: "article" },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("el-GR", { year: "numeric", month: "long", day: "numeric" });
}

export default function InsightPostPage({ params }: { params: { slug: string } }) {
  const post = getInsightPost(params.slug);
  if (!post) notFound();

  return (
    <Container className="py-14 sm:py-20">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
        <Link href="/nomika-nea" className="hover:text-accent hover:underline">
          Νομικά Νέα
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-ink">{post.title}</span>
      </nav>

      <article className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{formatDate(post.publishedAt)}</p>
        <h1 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">{post.title}</h1>
        <div className="prose-body mt-6 text-ink-soft">
          {post.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        {post.relatedHref && (
          <p className="mt-8 text-sm text-ink-soft">
            Σχετική ενότητα:{" "}
            <Link href={post.relatedHref.href} className="font-semibold text-accent hover:underline">
              {post.relatedHref.label}
            </Link>
          </p>
        )}
      </article>

      <div className="mt-16 max-w-3xl">
        <CTASection locale="el" />
      </div>
    </Container>
  );
}
