import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import ServiceList from "@/components/ServiceList";
import CTASection from "@/components/CTASection";
import { immigrationEn } from "@/content/immigration";

export function generateStaticParams() {
  return immigrationEn.subPages.map((s) => ({ subpage: s.slug }));
}

export function generateMetadata({ params }: { params: { subpage: string } }): Metadata {
  const sub = immigrationEn.subPages.find((s) => s.slug === params.subpage);
  if (!sub) return {};
  return {
    title: sub.seoTitle ?? sub.title,
    description: sub.metaDescription,
    openGraph: { title: sub.seoTitle ?? sub.title, description: sub.metaDescription },
  };
}

export default function ImmigrationSubPageEn({ params }: { params: { subpage: string } }) {
  const sub = immigrationEn.subPages.find((s) => s.slug === params.subpage);
  if (!sub) notFound();

  return (
    <Container className="py-14 sm:py-20">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink-soft">
        <Link href={`/en/${immigrationEn.slug}`} className="hover:text-accent hover:underline">
          {immigrationEn.title}
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-ink">{sub.title}</span>
      </nav>

      <PageHeader title={sub.title} />
      <div className="prose-body mt-6 max-w-3xl text-ink-soft">
        {sub.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="mt-10 max-w-3xl">
        <ServiceList services={sub.services} locale="en" />
      </div>

      {sub.processNote && (
        <div className="mt-10 max-w-3xl rounded-card border border-accent-soft/60 bg-bg-alt p-6">
          <h2 className="text-base font-bold text-ink">What to expect</h2>
          <div className="prose-body mt-2 text-sm text-ink-soft">
            {sub.processNote.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      )}

      {sub.firstMeeting && (
        <div className="mt-6 max-w-3xl rounded-card border border-accent-soft/60 bg-surface p-6">
          <h2 className="text-base font-bold text-ink">What to bring to your first meeting</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
            {sub.firstMeeting.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-16">
        <CTASection locale="en" href="/en/contact" />
      </div>
    </Container>
  );
}
