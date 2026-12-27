import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import { CardLink } from "@/components/Card";
import CTASection from "@/components/CTASection";
import { pillars, getPillar } from "@/content/practice-areas";

export function generateStaticParams() {
  return pillars.map((p) => ({ pillar: p.slug }));
}

export function generateMetadata({ params }: { params: { pillar: string } }): Metadata {
  const pillar = getPillar(params.pillar);
  if (!pillar) return {};
  return {
    title: pillar.seoTitle ?? pillar.title,
    description: pillar.metaDescription,
    openGraph: { title: pillar.seoTitle ?? pillar.title, description: pillar.metaDescription },
  };
}

export default function PillarPage({ params }: { params: { pillar: string } }) {
  const pillar = getPillar(params.pillar);
  if (!pillar) notFound();

  return (
    <Container className="py-14 sm:py-20">
      <PageHeader eyebrow={pillar.tagline} title={pillar.title} />
      <div className="prose-body mt-6 max-w-3xl text-ink-soft">
        {pillar.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {pillar.subPages.map((sub) => (
          <CardLink key={sub.slug} href={`/${pillar.slug}/${sub.slug}`} title={sub.title} blurb={sub.cardBlurb} image={sub.image} />
        ))}
      </div>

      <div className="mt-16">
        <CTASection locale="el" />
      </div>
    </Container>
  );
}
