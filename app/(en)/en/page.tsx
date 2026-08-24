import Link from "next/link";
import type { Metadata } from "next";
import Container from "@/components/Container";
import { CardLink } from "@/components/Card";
import CTASection from "@/components/CTASection";
import GeometricAccent from "@/components/GeometricAccent";
import { pillars } from "@/content/practice-areas";
import { immigrationEn } from "@/content/immigration";

export const metadata: Metadata = {
  title: "Lawyer · Mediator, Athens",
  description:
    "Sole legal practice in Athens: family, civil, corporate and real estate law, plus immigration law. Certified mediator (Law 4640/2019).",
  openGraph: {
    title: "AKP Law — Lawyer · Mediator, Athens",
    description: "Sole legal practice in Athens: family, civil, corporate and real estate law, plus immigration law.",
  },
};

export default function HomePageEn() {
  return (
    <>
      {/*
        Fraud/impersonation warning banner — intentionally not shipped at
        launch. Worth adding once the site has enough traffic to be a
        plausible impersonation target.

        <FraudWarningBanner />
      */}

      <section className="relative overflow-hidden border-b border-accent-soft/50 bg-bg-alt">
        <GeometricAccent className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 sm:h-[28rem] sm:w-[28rem]" />
        <Container className="relative py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wide text-accent">Lawyer · Mediator</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
              Clear legal guidance, at every stage of your matter
            </h1>
            <p className="mt-5 text-lg text-ink-soft">
              A sole legal practice in Athens, covering family and civil law, real estate, corporate &amp;
              commercial law, and immigration law — as well as mediation services.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/en/contact"
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-surface hover:opacity-90"
              >
                Book a Consultation
              </Link>
              <Link
                href="/en/about"
                className="rounded-full border border-accent px-6 py-3 text-sm font-semibold text-accent hover:bg-surface"
              >
                Learn more
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Practice Areas</h2>
            <p className="mt-3 text-ink-soft">
              Four core pillars of legal services, organised so you can quickly find the matter that concerns you.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <CardLink key={pillar.slugEn} href={`/en/${pillar.slugEn}`} title={pillar.titleEn!} blurb={pillar.taglineEn!} />
            ))}
            <CardLink
              href={`/en/${immigrationEn.slug}`}
              title={immigrationEn.title}
              blurb={immigrationEn.tagline}
              eyebrow="EN / ΕΛ"
            />
          </div>
        </Container>
      </section>

      <section className="border-y border-accent-soft/50 bg-bg-alt py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-accent">Mediation</p>
              <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">
                A gentler route to resolution, when it fits
              </h2>
              <p className="mt-4 text-ink-soft">
                As a certified mediator (Law 4640/2019), we also offer mediation services for family, commercial
                and civil disputes — a process where neither side is represented one-sidedly, and the aim is for
                the parties themselves to reach an agreement.
              </p>
              <Link href="/en/mediation" className="mt-5 inline-block text-sm font-semibold text-accent hover:underline">
                More about Mediation →
              </Link>
            </div>
            <div className="rounded-card border border-accent-soft/60 bg-surface p-6">
              <ul className="space-y-3 text-sm text-ink">
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-accent">✓</span> Neutral role — neither side is represented
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-accent">✓</span> Structured discussion, in a private and confidential setting
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="text-accent">✓</span> A resulting agreement can be given enforceable status
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div className="mx-auto aspect-square w-48 rounded-full bg-bg-alt sm:w-64 lg:mx-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-accent">About</p>
              <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">A little about the lawyer</h2>
              <p className="mt-4 text-ink-soft">
                An Athens lawyer and certified mediator, covering family, civil, corporate and immigration law.
                The approach emphasises a clear explanation of process, so every client knows what to expect at
                each stage.
              </p>
              <Link href="/en/about" className="mt-5 inline-block text-sm font-semibold text-accent hover:underline">
                See the full profile →
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Container className="pb-20">
        <CTASection locale="en" href="/en/contact" />
      </Container>
    </>
  );
}
