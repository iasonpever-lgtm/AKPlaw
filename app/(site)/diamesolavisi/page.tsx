import type { Metadata } from "next";
import Container from "@/components/Container";
import { CardLink } from "@/components/Card";
import CTASection from "@/components/CTASection";
import { mediationIntro, mediationSubPages } from "@/content/mediation";

export const metadata: Metadata = {
  title: "Διαμεσολάβηση",
  description:
    "Διαπιστευμένη διαμεσολαβήτρια (Ν.4640/2019) — διαμεσολάβηση σε αστικές και εμπορικές διαφορές ως ταχύτερη οδός επίλυσης, εκτός δικαστηρίου.",
};

export default function MediationLandingPage() {
  return (
    <>
      <section className="border-b border-accent-soft/50 bg-bg-alt py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wide text-accent">Δικηγόρος · Διαμεσολαβήτρια</p>
            <h1 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">Διαμεσολάβηση</h1>
            <div className="prose-body mt-5 text-lg text-ink-soft">
              {mediationIntro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <h2 className="text-2xl font-extrabold text-ink">Στην ενότητα αυτή</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {mediationSubPages.map((sub) => (
            <CardLink key={sub.slug} href={`/diamesolavisi/${sub.slug}`} title={sub.title} blurb={sub.cardBlurb} image={sub.image} />
          ))}
        </div>

        <div className="mt-16">
          <CTASection locale="el" />
        </div>
      </Container>
    </>
  );
}
