import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Athens lawyer and certified mediator (Law 4640/2019) — education, working languages and how we work with clients.",
};

export default function AboutPageEn() {
  return (
    <Container className="py-14 sm:py-20">
      <PageHeader eyebrow="About Me" title="My approach" lead="Athens Lawyer · Accredited Mediator" />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div className="aspect-[3/4] w-full rounded-card bg-bg-alt" aria-hidden="true" />

        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-bold text-ink">Titles &amp; Standing</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink">
              <li>Lawyer, member of the Athens Bar Association</li>
              <li>Accredited Mediator of the Ministry of Justice, under Law 4640/2019</li>
              <li>Graduate of the Law School of the National and Kapodistrian University of Athens</li>
              <li>[Postgraduate qualification, if applicable]</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Working Languages</h2>
            <p className="mt-3 text-sm text-ink-soft">Greek, English.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">How we work together</h2>
            <div className="mt-3 space-y-4 text-sm text-ink-soft">
              <p>
                The first contact is usually an initial meeting — in person or remote, depending on your
                preference — where we discuss your matter, I explain the process that the specific case will
                follow, and what you need to know for the next steps.
              </p>
              <p>
                Throughout a case, communication stays clear about where things stand, the options you have, and
                what to expect next. The aim is for you to feel informed about your matter at every stage, not
                just at the end of it.
              </p>
              <p>
                As an accredited mediator, when a matter is suited to mediation rather than the court route, we
                will discuss it as an alternative option — always with you deciding which route to take.
              </p>
            </div>
          </section>
        </div>
      </div>

      <div className="mt-16">
        <CTASection locale="en" href="/en/contact" />
      </div>
    </Container>
  );
}
