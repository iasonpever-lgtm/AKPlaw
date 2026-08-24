import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import ServiceList from "@/components/ServiceList";
import CTASection from "@/components/CTASection";
import { pillars, getSubPage } from "@/content/practice-areas";

export function generateStaticParams() {
  return pillars.flatMap((p) => p.subPages.map((s) => ({ pillar: p.slug, subpage: s.slug })));
}

export function generateMetadata({ params }: { params: { pillar: string; subpage: string } }): Metadata {
  const found = getSubPage(params.pillar, params.subpage);
  if (!found) return {};
  const { subPage } = found;
  return {
    title: subPage.seoTitle ?? subPage.title,
    description: subPage.metaDescription,
    openGraph: { title: subPage.seoTitle ?? subPage.title, description: subPage.metaDescription },
  };
}

export default function SubPage({ params }: { params: { pillar: string; subpage: string } }) {
  const found = getSubPage(params.pillar, params.subpage);
  if (!found) notFound();
  const { pillar, subPage } = found;

  return (
    <Container className="py-14 sm:py-20">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink-soft">
        <Link href={`/${pillar.slug}`} className="hover:text-accent hover:underline">
          {pillar.title}
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-ink">{subPage.title}</span>
      </nav>

      <PageHeader title={subPage.title} />
      <div className="prose-body mt-6 max-w-3xl text-ink-soft">
        {subPage.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="mt-10 max-w-3xl">
        <ServiceList services={subPage.services} locale="el" />
      </div>

      {subPage.processNote && (
        <div className="mt-10 max-w-3xl rounded-card border border-accent-soft/60 bg-bg-alt p-6">
          <h2 className="text-base font-bold text-ink">Τι να περιμένετε</h2>
          <div className="prose-body mt-2 text-sm text-ink-soft">
            {subPage.processNote.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      )}

      {subPage.firstMeeting && (
        <div className="mt-6 max-w-3xl rounded-card border border-accent-soft/60 bg-surface p-6">
          <h2 className="text-base font-bold text-ink">Τι να φέρετε στην πρώτη συνάντηση</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
            {subPage.firstMeeting.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {subPage.relatedLinks && subPage.relatedLinks.length > 0 && (
        <div className="mt-6 max-w-3xl text-sm text-ink-soft">
          {subPage.relatedLinks.map((link) => (
            <p key={link.href}>
              Σχετικό:{" "}
              <Link href={link.href} className="font-semibold text-accent hover:underline">
                {link.label}
              </Link>
            </p>
          ))}
        </div>
      )}

      <div className="mt-16">
        <CTASection locale="el" />
      </div>
    </Container>
  );
}
