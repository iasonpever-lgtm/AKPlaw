import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy and personal data protection policy (GDPR) for this website.",
};

export default function PrivacyPageEn() {
  return (
    <Container className="py-14 sm:py-20">
      <PageHeader eyebrow="Legal" title="Privacy Policy" />

      <div className="prose-body mt-8 max-w-3xl space-y-6 text-sm text-ink-soft">
        <section>
          <h2 className="text-base font-bold text-ink">Data Controller</h2>
          <p className="mt-2">
            The controller for personal data collected through this website is Anna Kouroupaki-Peveretou, lawyer,
            [insert full details / tax number / registered office].
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-ink">What data is collected</h2>
          <p className="mt-2">
            The contact form collects the details you voluntarily provide: full name, email, phone number
            (optional), and a description of your matter.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-ink">Purpose of processing</h2>
          <p className="mt-2">
            This data is used solely to contact you regarding your request for a consultation or legal
            assistance, and is not shared with third parties beyond what may be required by law.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-ink">Your rights</h2>
          <p className="mt-2">
            You have the right to access, correct, delete, and restrict the processing of your data, in
            accordance with the General Data Protection Regulation (GDPR). To exercise your rights, contact us
            at{" "}
            <a href="mailto:info@akplegaloffice.com" className="text-accent hover:underline">
              info@akplegaloffice.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-ink">Cookies &amp; Traffic Analytics</h2>
          <p className="mt-2">
            This website does not currently use traffic-analytics tools (e.g. Google Analytics) beyond the
            strictly necessary technical cookies for its operation (such as storing your display-theme
            preference). [Placeholder for future update, should an analytics tool be added.]
          </p>
        </section>

        <p className="pt-2 text-xs">Last updated: [date].</p>
      </div>
    </Container>
  );
}
