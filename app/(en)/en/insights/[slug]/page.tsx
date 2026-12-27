import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import CTASection from "@/components/CTASection";
import BlogSidebar from "@/components/BlogSidebar";
import { insightPosts, getInsightPostByEnSlug } from "@/content/insights";

export function generateStaticParams() {
  return insightPosts.map((p) => ({ slug: p.slugEn! }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getInsightPostByEnSlug(params.slug);
  if (!post) return {};
  return {
    title: post.seoTitleEn ?? post.titleEn,
    description: post.metaDescriptionEn,
    openGraph: { title: post.seoTitleEn ?? post.titleEn, description: post.metaDescriptionEn, type: "article" },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
}

export default function InsightPostPageEn({ params }: { params: { slug: string } }) {
  const post = getInsightPostByEnSlug(params.slug);
  if (!post) notFound();

  return (
    <Container className="py-14 sm:py-20">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
        <Link href="/en/insights" className="hover:text-accent hover:underline">
          Legal Insights
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-ink">{post.titleEn}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <div>
          <article className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{formatDate(post.publishedAt)}</p>
            <h1 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">{post.titleEn}</h1>
            {post.image && (
              <div className="relative mt-6 h-56 w-full overflow-hidden rounded-card sm:h-72">
                <Image src={post.image} alt="" fill sizes="(min-width: 1024px) 768px, 100vw" className="object-cover" />
              </div>
            )}
            <div className="prose-body mt-6 text-ink-soft">
              {post.bodyEn!.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {post.relatedHrefEn && (
              <p className="mt-8 text-sm text-ink-soft">
                Related:{" "}
                <Link href={post.relatedHrefEn.href} className="font-semibold text-accent hover:underline">
                  {post.relatedHrefEn.label}
                </Link>
              </p>
            )}
          </article>

          <div className="mt-16 max-w-3xl">
            <CTASection locale="en" href="/en/contact" />
          </div>
        </div>

        <BlogSidebar locale="en" posts={insightPosts} basePath="/en/insights" excludeSlug={post.slugEn} />
      </div>
    </Container>
  );
}
