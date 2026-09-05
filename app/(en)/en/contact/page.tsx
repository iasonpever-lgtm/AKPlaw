import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book an appointment for an initial meeting — contact details, office address and opening hours.",
};

export default function ContactPageEn() {
  return (
    <Container className="py-14 sm:py-20">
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
                  <a href="mailto:info@akplaw.gr" className="text-accent hover:underline">
                    info@akplaw.gr
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink-soft">Phone</dt>
                <dd>
                  <a href="tel:+302100000000" className="text-accent hover:underline">
                    +30 21X XXX XXXX
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink-soft">Office Address</dt>
                <dd>[Street &amp; Number], [Postal Code] Athens, Greece</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink-soft">Opening Hours</dt>
                <dd>Monday–Friday, [09:00–17:00] (by appointment)</dd>
              </div>
            </dl>
          </div>

          <div className="aspect-video w-full rounded-card bg-bg-alt" aria-hidden="true">
            {/* Map placeholder — embed a real map (e.g. Google Maps / OpenStreetMap) once the office address is finalised. */}
          </div>
        </div>
      </div>
    </Container>
  );
}
