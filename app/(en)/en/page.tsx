import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Container from "@/components/Container";
import { CardLink } from "@/components/Card";
import CTASection from "@/components/CTASection";
import { HeroQuickLink, CalculatorIcon, GuideIcon } from "@/components/HeroQuickLink";
import ChatWidget from "@/components/ChatWidget";
import MissionVisionCards from "@/components/MissionVisionCards";

export const metadata: Metadata = {
  title: "Advocate · Mediator, Athens",
  description:
    "Legal services in Athens for private-law matters: family and inheritance law, real estate law, corporate and commercial matters, immigration law. Mediation in civil and commercial disputes.",
  openGraph: {
    title: "AKP Law Office — Advocate · Mediator, Athens",
    description:
      "Legal services in Athens for private-law matters, with particular focus on family and inheritance law, real estate law, corporate and commercial matters, and immigration law.",
  },
};

// Kept in step with the Greek homepage's PRACTICE_CARDS (app/(site)/page.tsx)
// per the EL/EN consistency rule in content/nav.ts: same three cards, same
// order, same numbering, same image slots. Golden Visa and Immigration Law
// cards removed from this grid 2026-12-26 — both pages still exist, just not
// featured here. First card renamed to match the Greek "Αστικό" rename.
const PRACTICE_CARDS = [
  {
    number: "01",
    title: "Civil Law",
    blurb: "Divorce, maintenance, child custody and inheritance matters",
    href: "/en/family-inheritance-law",
    image: "/images/practice/civil.jpg" as string | undefined,
  },
  {
    number: "02",
    title: "Real Estate Law",
    blurb: "Sales, title searches, leases and ownership disputes",
    href: "/en/real-estate",
    image: "/images/practice/real-estate.jpg" as string | undefined,
  },
  {
    number: "03",
    title: "Corporate and Commercial Law",
    blurb: "Company formation, commercial contracts, debt recovery and employment relations",
    href: "/en/corporate-commercial-law",
    image: "/images/practice/corporate.jpg" as string | undefined,
  },
];

const MEDIATION_POINTS = [
  {
    title: "A neutral, impartial role",
    body: "The mediator facilitates dialogue without representing or favouring either side.",
  },
  {
    title: "A structured, confidential process",
    body: "The discussion takes place in a private setting, with respect for each party's needs and positions.",
  },
  {
    title: "A faster, consensual approach",
    body: "The parties look together for a practical solution, avoiding a drawn-out court dispute wherever possible.",
  },
];

const ABOUT_PARAGRAPHS = [
  "I am a lawyer, a graduate of the Law School of the National and Kapodistrian University of Athens, a member of the Athens Bar Association and an accredited mediator of the Ministry of Justice.",
  "I take on private-law matters, with particular focus on family and inheritance law, real estate law, corporate and commercial matters, and immigration law. Alongside this, I provide mediation services in civil and commercial disputes.",
  "My choice to practise law comes from a deep and long-standing sense of justice. From an early age I found it hard to accept injustice, and felt the need to stand by whoever is on the weaker side of a dispute. For me, that feeling is not simply a professional obligation — it is the starting point of every decision, from which cases I take on to how I handle them.",
  "Every case a client entrusts to me becomes my own problem. I don't manage it from a distance, or treat it as just one more file among many. Behind every case is a person going through a difficult moment, and that shapes how I listen, how I advise, and how I stand beside them throughout the process — even when someone comes to me only for an initial legal opinion.",
  "I speak clearly and in plain language: a client always knows where their case stands and what they can realistically expect, even when the answer isn't the one they were hoping for. I explain the process, the options available, and the possible difficulties at each stage, because for me legal support isn't limited to handling a case — it means standing beside the person who trusts me, and being their shield against injustice.",
];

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
        <Container className="relative py-16 sm:py-24">
          {/* Eyebrow + heading span the full text column on their own row,
              so the quick-links cards below (row 2) can be top-aligned with
              the paragraph rather than with this (variable-height) heading
              block — see the row-2 grid's `lg:items-start` below
              (2026-12-26 alignment request; kept in step with the Greek
              homepage). */}
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold uppercase tracking-wide text-accent">Advocate · Mediator</p>
              <h1 className="mt-3 text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
                Legal guidance with clarity, at every stage of your case
              </h1>
            </div>
          </div>

          <div className="mt-5 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
            <div className="lg:col-span-7">
              <p className="text-lg text-ink-soft">
                Legal services in Athens for private-law matters, with particular focus on family and inheritance
                law, real estate law, corporate and commercial matters, and immigration law. Mediation services
                are also available for civil and commercial disputes.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/en/contact"
                  className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-surface hover:opacity-90"
                >
                  Book an Appointment
                </Link>
                <Link
                  href="/en/contact"
                  className="rounded-full border border-accent px-6 py-3 text-sm font-semibold text-accent hover:bg-surface"
                >
                  Learn more
                </Link>
              </div>
            </div>
            {/* Quick-links grid (2026-12-26 request) — kept in step with the
                Greek homepage; see content/nav.ts EL/EN consistency rule.
                The two practice-area cards (Civil, Real Estate Law) were
                removed on request — the top nav already covers those. */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <HeroQuickLink
                  href="/en/contact#cost-calculator"
                  icon={<CalculatorIcon />}
                  title="Cost Calculator"
                  blurb="See an estimated fee range for your case."
                />
                <HeroQuickLink
                  href="/en/contact#legal-guide"
                  icon={<GuideIcon />}
                  title="Legal Guide"
                  blurb="Answer a few questions and see your next steps."
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Practice Areas</h2>
            <p className="mt-3 text-ink-soft">
              The core areas of legal service, organised so you can quickly find the matter that concerns you.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_CARDS.map((card) => (
              <CardLink
                key={card.href}
                href={card.href}
                title={card.title}
                blurb={card.blurb}
                image={card.image}
                number={card.number}
                learnMoreLabel="LEARN MORE"
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-accent-soft/50 bg-bg-alt py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-accent">Mediation</p>
              <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">
                A faster and more humane route to resolving disputes
              </h2>
              <p className="mt-4 text-ink-soft">
                As an accredited mediator, I conduct mediations in civil and commercial disputes. Mediation
                gives the parties the opportunity to discuss their dispute in a neutral, structured and strictly
                confidential setting, with the aim of finding a mutually acceptable solution. Unlike a long and
                often adversarial court process, it can lead to a substantive and faster resolution, with the
                parties themselves retaining control of the decisions that concern them.
              </p>
              <Link
                href="/en/mediation"
                className="mt-5 inline-block text-sm font-semibold text-accent hover:underline"
              >
                More about Mediation →
              </Link>
            </div>
            <ul className="space-y-4">
              {MEDIATION_POINTS.map((point) => (
                <li key={point.title} className="rounded-card border border-accent-soft/60 bg-surface p-5">
                  <h3 className="text-base font-bold text-ink">{point.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-soft">{point.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:items-start">
            <div className="relative mx-auto aspect-square w-48 shrink-0 overflow-hidden rounded-full ring-4 ring-accent-soft ring-offset-4 ring-offset-bg sm:w-64 lg:mx-0 lg:w-full lg:max-w-sm">
              <Image
                src="/images/about/portrait.jpg"
                alt="Advocate · Mediator, AKP Law Office"
                fill
                sizes="(min-width: 1024px) 33vw, 192px"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-accent">About Me</p>
              <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">My approach</h2>
              <div className="prose-body mt-4 space-y-4 text-ink-soft">
                {ABOUT_PARAGRAPHS.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-14">
            <MissionVisionCards locale="en" />
          </div>
        </Container>
      </section>

      <Container className="pb-20">
        <CTASection locale="en" href="/en/contact" />
      </Container>

      <ChatWidget locale="en" appointmentHref="/en/contact#book-appointment" />
    </>
  );
}
