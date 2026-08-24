import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import { CardLink } from "@/components/Card";
import CTASection from "@/components/CTASection";
import { immigrationEl } from "@/content/immigration";

export const metadata: Metadata = {
  title: immigrationEl.seoTitle ?? immigrationEl.title,
  description: immigrationEl.metaDescription,
  openGraph: { title: immigrationEl.seoTitle ?? immigrationEl.title, description: immigrationEl.metaDescription },
};

export default function ImmigrationLandingPage() {
  const pillar = immigrationEl;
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
          <CardLink key={sub.slug} href={`/${pillar.slug}/${sub.slug}`} title={sub.title} blurb={sub.cardBlurb} />
        ))}
      </div>

      <div className="mt-16">
        <CTASection locale="el" />
      </div>
    </Container>
  );
}
