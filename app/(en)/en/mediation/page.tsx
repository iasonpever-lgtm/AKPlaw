import type { Metadata } from "next";
import Container from "@/components/Container";
import { CardLink } from "@/components/Card";
import CTASection from "@/components/CTASection";
import { mediationIntroEn, mediationSubPages } from "@/content/mediation";

export const metadata: Metadata = {
  title: "Mediation",
  description:
    "Accredited mediator (Law 4640/2019) — mediation in civil and commercial disputes as a faster, out-of-court route to resolution.",
};

export default function MediationLandingPageEn() {
  return (
    <>
      <section className="border-b border-accent-soft/50 bg-bg-alt py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wide text-accent">Advocate · Mediator</p>
            <h1 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">Mediation</h1>
            <div className="prose-body mt-5 text-lg text-ink-soft">
              {mediationIntroEn.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <h2 className="text-2xl font-extrabold text-ink">In this section</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {mediationSubPages.map((sub) => (
            <CardLink key={sub.slug} href={`/en/mediation/${sub.slugEn}`} title={sub.titleEn!} blurb={sub.cardBlurbEn!} image={sub.image} />
          ))}
        </div>

        <div className="mt-16">
          <CTASection locale="en" href="/en/contact" />
        </div>
      </Container>
    </>
  );
}
