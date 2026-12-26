"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Floating "quick contact" bubble (2026-12-26 request, inspired by a peer
// firm's tawk.to-powered chat popup) — deliberately NOT a real live-chat
// backend: there's no account wired up (see components/Footer.tsx's
// Social Media column for the same "build the look now, connect it later"
// pattern). Because of that, this never claims someone is live on the
// other end — no "Online 24/7" / "LIVE" badge, no free-text message box
// that would quietly go nowhere. It opens straight onto real, working
// contact options (phone, email, the booking anchor) instead.
//
// Rendered only on the Αρχική/Home and Επικοινωνία/Contact pages, per the
// request — not imported into the shared layout, so it never appears on
// practice-area pages etc. See app/(site)/page.tsx, app/(site)/epikoinonia,
// and their English mirrors for where it's placed.

type Locale = "el" | "en";

const COPY = {
  el: {
    teaserBadge: "Γρήγορη Επικοινωνία",
    teaserTagline: "Μιλήστε μαζί μας",
    name: "Άννα Κουρουπάκη",
    welcome:
      "Γεια σας! Ευχαριστώ που επισκεφθήκατε τον ιστότοπο. Για νομικές ερωτήσεις ή για να κλείσετε ραντεβού, επικοινωνήστε απευθείας στο τηλέφωνο ή μέσω email — θα σας απαντήσω το συντομότερο δυνατό.",
    callLabel: "Κλήση",
    emailLabel: "Αποστολή Email",
    appointmentLabel: "Κλείστε Ραντεβού",
    close: "Κλείσιμο",
    open: "Επικοινωνία",
  },
  en: {
    teaserBadge: "Quick Contact",
    teaserTagline: "Talk to us",
    name: "Anna Kouroupaki",
    welcome:
      "Hello! Thanks for visiting the site. For legal questions or to book an appointment, please reach out directly by phone or email — I'll get back to you as soon as possible.",
    callLabel: "Call",
    emailLabel: "Send Email",
    appointmentLabel: "Book an Appointment",
    close: "Close",
    open: "Contact",
  },
} as const;

const PHONE_DISPLAY = "+30 694 933 0770";
const PHONE_HREF = "+306949330770";
const EMAIL = "info@akplegaloffice.com";

function ChatBubbleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-6 w-6">
      <path
        d="M4 12c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8c-1.1 0-2.1-.2-3-.6L4 20l1.3-4.3C4.5 14.6 4 13.3 4 12z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ChatWidget({ locale = "el", appointmentHref }: { locale?: Locale; appointmentHref: string }) {
  const t = COPY[locale];
  const [open, setOpen] = useState(false);
  const [teaserVisible, setTeaserVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let wasDismissed = false;
    try {
      wasDismissed = sessionStorage.getItem("akp-chat-dismissed") === "1";
    } catch {
      // sessionStorage unavailable (e.g. privacy mode) — just skip the teaser.
    }
    if (wasDismissed) {
      setDismissed(true);
      return;
    }
    const timer = setTimeout(() => setTeaserVisible(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  function dismissTeaser() {
    setTeaserVisible(false);
    setDismissed(true);
    try {
      sessionStorage.setItem("akp-chat-dismissed", "1");
    } catch {
      // ignore
    }
  }

  function openPanel() {
    setTeaserVisible(false);
    setOpen(true);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[88vw] max-w-sm overflow-hidden rounded-2xl border border-accent-soft/60 bg-surface shadow-xl">
          <div className="flex items-center justify-between bg-accent px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-surface/60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-surface" />
              </span>
              <p className="text-sm font-bold text-surface">{t.name}</p>
            </div>
            <button
              type="button"
              aria-label={t.close}
              onClick={() => setOpen(false)}
              className="flex h-6 w-6 items-center justify-center rounded-full text-surface/90 hover:bg-surface/10 hover:text-surface"
            >
              ✕
            </button>
          </div>

          <div className="space-y-4 p-4">
            <div className="flex gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-bg-alt">
                <Image src="/images/about/portrait.jpg" alt="" fill sizes="40px" className="object-cover" />
              </div>
              <p className="rounded-2xl rounded-tl-sm bg-bg-alt p-3 text-sm leading-relaxed text-ink">{t.welcome}</p>
            </div>

            <div className="space-y-2">
              <a
                href={`tel:${PHONE_HREF}`}
                className="flex items-center justify-center gap-2 rounded-full border border-accent px-4 py-2.5 text-sm font-semibold text-accent hover:bg-bg-alt"
              >
                {t.callLabel} · {PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center justify-center gap-2 rounded-full border border-accent px-4 py-2.5 text-sm font-semibold text-accent hover:bg-bg-alt"
              >
                {t.emailLabel}
              </a>
              <Link
                href={appointmentHref}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-surface hover:opacity-90"
              >
                {t.appointmentLabel}
              </Link>
            </div>
          </div>
        </div>
      )}

      {!open && teaserVisible && !dismissed && (
        <div className="relative w-36 overflow-hidden rounded-2xl border border-accent-soft/60 bg-surface shadow-xl">
          <button
            type="button"
            aria-label={t.close}
            onClick={dismissTeaser}
            className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink/60 text-[10px] text-surface hover:bg-ink/80"
          >
            ✕
          </button>
          <button type="button" onClick={openPanel} className="block w-full text-left">
            <div className="relative aspect-[4/5] w-full bg-bg-alt">
              <Image src="/images/about/portrait.jpg" alt="" fill sizes="144px" className="object-cover" />
            </div>
            <div className="bg-accent px-2.5 py-1.5 text-[11px] font-semibold leading-snug text-surface">
              {t.teaserBadge} — {t.teaserTagline}
            </div>
          </button>
        </div>
      )}

      {!open && (
        <button
          type="button"
          onClick={openPanel}
          aria-label={t.open}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-surface shadow-lg hover:opacity-90"
        >
          <ChatBubbleIcon />
        </button>
      )}
    </div>
  );
}
