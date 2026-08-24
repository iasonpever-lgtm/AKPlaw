import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import { CardLink } from "@/components/Card";
import CTASection from "@/components/CTASection";
import { immigrationEn } from "@/content/immigration";

export const metadata: Metadata = {
  title: immigrationEn.seoTitle ?? immigrationEn.title,
  description: immigrationEn.metaDescription,
  openGraph: { title: immigrationEn.seoTitle ?? immigrationEn.title, description: immigrationEn.metaDescription },
};

export default function ImmigrationLandingPageEn() {
  const pillar = immigrationEn;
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
          <CardLink key={sub.slug} href={`/en/${pillar.slug}/${sub.slug}`} title={sub.title} blurb={sub.cardBlurb} />
        ))}
      </div>

      <div className="mt-16">
        <CTASection locale="en" href="/en/contact" />
      </div>
    </Container>
  );
}
