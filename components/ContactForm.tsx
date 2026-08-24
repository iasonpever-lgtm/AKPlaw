"use client";

import { useState } from "react";

type Locale = "el" | "en";

const COPY = {
  el: {
    error: "Παρακαλώ συμπληρώστε τα υποχρεωτικά πεδία (ονοματεπώνυμο, email, περιγραφή).",
    thanksTitle: "Ευχαριστούμε για το μήνυμά σας",
    thanksBody:
      "Λάβαμε το αίτημά σας για ραντεβού. Θα επικοινωνήσουμε μαζί σας το συντομότερο δυνατό στα στοιχεία που δηλώσατε.",
    name: "Ονοματεπώνυμο",
    email: "Email",
    phone: "Τηλέφωνο",
    message: "Σύντομη περιγραφή του ζητήματος",
    preferredContact: "Προτιμώμενος τρόπος επικοινωνίας",
    privacyPre: "Τα στοιχεία που υποβάλλετε χρησιμοποιούνται αποκλειστικά για να επικοινωνήσουμε μαζί σας σχετικά με το αίτημά σας. Δείτε την",
    privacyLink: "Πολιτική Απορρήτου",
    privacyHref: "/apporrito",
    submit: "Αποστολή Αιτήματος",
  },
  en: {
    error: "Please fill in the required fields (name, email, description).",
    thanksTitle: "Thank you for your message",
    thanksBody: "We've received your consultation request. We'll get back to you as soon as possible using the details you provided.",
    name: "Full Name",
    email: "Email",
    phone: "Phone",
    message: "Brief description of your matter",
    preferredContact: "Preferred contact method",
    privacyPre: "The details you submit are used solely to contact you about your request. See our",
    privacyLink: "Privacy Policy",
    privacyHref: "/en/privacy",
    submit: "Send Request",
  },
} as const;

// Simple consultation-request form — no case-intake questionnaire, no
// backend wiring in v1. On submit it validates client-side and shows a
// confirmation state. Wire this `handleSubmit` up to an email service or
// API route when one is available; nothing here sends data anywhere yet.
export default function ContactForm({ locale = "el" }: { locale?: Locale }) {
  const t = COPY[locale];
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setError(t.error);
      return;
    }
    setError(null);
    // TODO: wire to an email service / API route. No data is transmitted yet.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div role="status" className="rounded-card border border-accent-soft/60 bg-surface p-6">
        <h2 className="text-lg font-bold text-ink">{t.thanksTitle}</h2>
        <p className="mt-2 text-sm text-ink-soft">{t.thanksBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-card border border-accent-soft/60 bg-surface p-6">
      {error && (
        <p role="alert" className="rounded-md border border-[var(--status-error)] bg-[var(--status-error)]/10 px-3 py-2 text-sm text-[var(--status-error)]">
          {error}
        </p>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-ink">
          {t.name} <span aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="mt-1.5 w-full rounded-md border border-accent-soft bg-surface px-3 py-2 text-sm text-ink"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink">
            {t.email} <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1.5 w-full rounded-md border border-accent-soft bg-surface px-3 py-2 text-sm text-ink"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-ink">
            {t.phone}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-1.5 w-full rounded-md border border-accent-soft bg-surface px-3 py-2 text-sm text-ink"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-ink">
          {t.message} <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1.5 w-full rounded-md border border-accent-soft bg-surface px-3 py-2 text-sm text-ink"
        />
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-ink">{t.preferredContact}</legend>
        <div className="mt-2 flex flex-wrap gap-4 text-sm text-ink-soft">
          <label className="flex items-center gap-2">
            <input type="radio" name="preferredContact" value="email" defaultChecked className="accent-[var(--accent)]" />
            {t.email}
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="preferredContact" value="phone" className="accent-[var(--accent)]" />
            {t.phone}
          </label>
        </div>
      </fieldset>

      <p className="text-xs text-ink-soft">
        {t.privacyPre}{" "}
        <a href={t.privacyHref} className="text-accent hover:underline">
          {t.privacyLink}
        </a>
        .
      </p>

      <button
        type="submit"
        className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-surface hover:opacity-90"
      >
        {t.submit}
      </button>
    </form>
  );
}
