import Link from "next/link";

const COPY = {
  el: {
    title: "Συζητήστε το ζήτημά σας",
    body: "Κλείστε ένα ραντεβού για αρχική συνάντηση, ώστε να συζητήσουμε τη συγκεκριμένη περίπτωσή σας και τα επόμενα βήματα.",
    cta: "Κλείστε Ραντεβού",
  },
  en: {
    title: "Discuss your situation",
    body: "Book an appointment for an initial meeting, so we can discuss your specific case and the next steps.",
    cta: "Book an Appointment",
  },
} as const;

export default function CTASection({ locale = "el", href = "/epikoinonia" }: { locale?: "el" | "en"; href?: string }) {
  const t = COPY[locale];
  return (
    <section className="rounded-card bg-accent px-6 py-10 text-center sm:px-10">
      <h2 className="text-2xl font-extrabold text-surface sm:text-3xl">{t.title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-surface/90 sm:text-base">{t.body}</p>
      <Link
        href={href}
        className="mt-6 inline-block rounded-full bg-surface px-6 py-3 text-sm font-semibold text-ink hover:opacity-90"
      >
        {t.cta}
      </Link>
    </section>
  );
}
