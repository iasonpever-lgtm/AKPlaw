import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import ServiceList from "@/components/ServiceList";
import CTASection from "@/components/CTASection";
import { immigrationEl } from "@/content/immigration";

export function generateStaticParams() {
  return immigrationEl.subPages.map((s) => ({ subpage: s.slug }));
}

export function generateMetadata({ params }: { params: { subpage: string } }): Metadata {
  const sub = immigrationEl.subPages.find((s) => s.slug === params.subpage);
  if (!sub) return {};
  return {
    title: sub.seoTitle ?? sub.title,
    description: sub.metaDescription,
    openGraph: { title: sub.seoTitle ?? sub.title, description: sub.metaDescription },
  };
}

export default function ImmigrationSubPage({ params }: { params: { subpage: string } }) {
  const sub = immigrationEl.subPages.find((s) => s.slug === params.subpage);
  if (!sub) notFound();

  return (
    <Container className="py-14 sm:py-20">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink-soft">
        <Link href={`/${immigrationEl.slug}`} className="hover:text-accent hover:underline">
          {immigrationEl.title}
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
        <ServiceList services={sub.services} locale="el" />
      </div>

      {sub.processNote && (
        <div className="mt-10 max-w-3xl rounded-card border border-accent-soft/60 bg-bg-alt p-6">
          <h2 className="text-base font-bold text-ink">Τι να περιμένετε</h2>
          <div className="prose-body mt-2 text-sm text-ink-soft">
            {sub.processNote.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      )}

      {sub.firstMeeting && (
        <div className="mt-6 max-w-3xl rounded-card border border-accent-soft/60 bg-surface p-6">
          <h2 className="text-base font-bold text-ink">Τι να φέρετε στην πρώτη συνάντηση</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
            {sub.firstMeeting.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-16">
        <CTASection locale="el" />
      </div>
    </Container>
  );
}
