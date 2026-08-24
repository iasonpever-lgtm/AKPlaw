import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { mediationSubPages } from "@/content/mediation";

export function generateStaticParams() {
  return mediationSubPages.map((s) => ({ subpage: s.slugEn! }));
}

export function generateMetadata({ params }: { params: { subpage: string } }): Metadata {
  const sub = mediationSubPages.find((s) => s.slugEn === params.subpage);
  if (!sub) return {};
  return {
    title: sub.seoTitleEn ?? sub.titleEn,
    description: sub.metaDescriptionEn,
    openGraph: { title: sub.seoTitleEn ?? sub.titleEn, description: sub.metaDescriptionEn },
  };
}

export default function MediationSubPageEn({ params }: { params: { subpage: string } }) {
  const sub = mediationSubPages.find((s) => s.slugEn === params.subpage);
  if (!sub) notFound();

  return (
    <Container className="py-14 sm:py-20">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink-soft">
        <Link href="/en/mediation" className="hover:text-accent hover:underline">
          Mediation
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-ink">{sub.titleEn}</span>
      </nav>

      <PageHeader title={sub.titleEn!} />
      <div className="prose-body mt-6 max-w-3xl text-ink-soft">
        {sub.introEn!.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="mt-10 max-w-3xl rounded-card border border-accent-soft/60 bg-surface p-6">
        <h2 className="text-base font-bold text-ink">What can be mediated</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
          {sub.whatCanBeMediatedEn!.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="mt-10 max-w-3xl">
        <h2 className="text-xl font-bold text-ink">How the process works</h2>
        <ol className="mt-4 space-y-5">
          {sub.howItWorksEn!.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft/40 text-sm font-bold text-ink">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-ink">{step.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-16">
        <CTASection locale="en" href="/en/contact" />
      </div>
    </Container>
  );
}
