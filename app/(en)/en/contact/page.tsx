import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import CostCalculator from "@/components/CostCalculator";
import LegalGuide from "@/components/LegalGuide";
import OfficeLocation from "@/components/OfficeLocation";
import ChatWidget from "@/components/ChatWidget";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "A few words on my approach to working with clients, and how to book an appointment — contact details, office address and opening hours.",
};

// "About Me" merged into this page (2026-12-26 request, kept in step with
// the Greek site — see content/nav.ts EL/EN consistency rule). /en/about now
// just redirects here (see app/(en)/en/about/page.tsx).
//
// "Cost Calculator" also merged in here (2026-12-26 follow-up) — previously
// its own page at /en/cost-calculator, now sits between the About block and
// Book an Appointment. /en/cost-calculator redirects to the
// #cost-calculator anchor below.
//
// "Legal Guide" added as a new section below Book an Appointment (2026-12-26
// follow-up, inspired by a peer firm's own guide) — the homepage hero's
// "Contact" quick-link card now points to this new #legal-guide anchor
// instead.
//
// "Our office" (OfficeLocation) added below Legal Guide (2026-12-26
// follow-up) — a full-bleed address/phone/email + embedded Google map
// band, kept in step with the Greek page; see that file for why it sits
// outside <Container> and why the old map placeholder is gone.
export default function ContactPageEn() {
  return (
    <>
    <Container className="py-14 sm:py-20">
      <PageHeader eyebrow="About Me" title="My approach" lead="Athens Lawyer · Accredited Mediator" />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-card bg-bg-alt">
          <Image
            src="/images/about/portrait.jpg"
            alt="Advocate · Mediator, AKP Law"
            fill
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="object-cover"
          />
        </div>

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

      <div id="cost-calculator" className="mt-16 scroll-mt-24 border-t border-accent-soft/50 pt-16">
        <PageHeader
          eyebrow="Digital Services"
          title="Case Cost Calculator"
          lead="Select your case type for an estimated fee range. This is an estimate, not a binding offer — the final fee is agreed after a short meeting."
        />
        <div className="mt-10">
          <CostCalculator locale="en" />
        </div>
      </div>

      <div id="book-appointment" className="mt-16 scroll-mt-24 border-t border-accent-soft/50 pt-16">
        <PageHeader
          eyebrow="Contact"
          title="Book an Appointment"
          lead="Fill in the form or reach out directly — I'll get back to you as soon as possible."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <ContactForm locale="en" />

          <div className="space-y-8">
            <div className="rounded-card border border-accent-soft/60 bg-bg-alt p-6">
              <h2 className="text-base font-bold text-ink">Contact Details</h2>
              <dl className="mt-3 space-y-3 text-sm text-ink">
                <div>
                  <dt className="font-semibold text-ink-soft">Email</dt>
                  <dd>
                    <a href="mailto:info@akplegaloffice.com" className="text-accent hover:underline">
                      info@akplegaloffice.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-soft">Phone</dt>
                  <dd>
                    <a href="tel:+306949330770" className="text-accent hover:underline">
                      +30 694 933 0770
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-soft">Office Address</dt>
                  <dd>Aeroporon, Palaio Faliro, Athens, Greece</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink-soft">Opening Hours</dt>
                  <dd>Monday–Friday, [09:00–17:00] (by appointment)</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div id="legal-guide" className="mt-16 scroll-mt-24 border-t border-accent-soft/50 pt-16">
        <PageHeader
          eyebrow="Digital Services"
          title="Legal Guide"
          lead="Pick your topic to see what to discuss and which documents to bring to the meeting. We don't ask for your name or documents — this guide is not legal advice."
        />
        <div className="mt-10">
          <LegalGuide locale="en" />
        </div>
      </div>
    </Container>

    <OfficeLocation locale="en" />
    <ChatWidget locale="en" appointmentHref="#book-appointment" />
    </>
  );
}
