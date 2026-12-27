// Visual "process steps" treatment for the existing "Πώς λειτουργεί η
// συνεργασία" / "How we work together" copy on the contact/about page
// (2026-12-27 request, inspired by a peer firm's numbered step layout —
// re-skinned entirely in AKP's own palette/components, not copied). The
// copy itself is unchanged from the original three paragraphs; this only
// adds a short title per step and a numbered/icon timeline so the section
// reads as a visual process rather than a wall of text.

const ICONS = {
  phone: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 6.75c0 8.284 6.716 15 15 15h1.5a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106a1.125 1.125 0 00-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
    />
  ),
  chat: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
    />
  ),
  exchange: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h18M16.5 3L21 7.5m0 0L16.5 12M21 7.5H3" />
  ),
};

const COPY = {
  el: {
    eyebrow: "Η διαδικασία",
    title: "Πώς λειτουργεί η συνεργασία",
    steps: [
      {
        icon: "phone" as const,
        title: "Αρχική Επαφή",
        body: "Η πρώτη επαφή γίνεται συνήθως με μια αρχική συνάντηση — δια ζώσης ή εξ αποστάσεως, ανάλογα με την προτίμησή σας — όπου συζητάμε το ζήτημά σας, σας εξηγώ τη διαδικασία που ακολουθεί η συγκεκριμένη υπόθεση και ό,τι χρειάζεται να γνωρίζετε για τα επόμενα βήματα.",
      },
      {
        icon: "chat" as const,
        title: "Συνεχής Ενημέρωση",
        body: "Καθ’ όλη τη διάρκεια μιας υπόθεσης, η επικοινωνία γίνεται με σαφήνεια ως προς την πορεία, τις επιλογές που έχετε και τι αναμένεται να συμβεί στη συνέχεια. Στόχος είναι να αισθάνεστε ενημερωμένοι για την υπόθεσή σας σε κάθε στάδιο, όχι μόνο στο τέλος της.",
      },
      {
        icon: "exchange" as const,
        title: "Διαμεσολάβηση ως Εναλλακτική",
        body: "Ως διαπιστευμένη διαμεσολαβήτρια, όταν μια υπόθεση προσφέρεται για διαμεσολάβηση αντί για δικαστική οδό, θα το συζητήσουμε ως εναλλακτική επιλογή — πάντα με δική σας απόφαση για το ποια οδό θα ακολουθήσετε.",
      },
    ],
  },
  en: {
    eyebrow: "The process",
    title: "How we work together",
    steps: [
      {
        icon: "phone" as const,
        title: "Initial Contact",
        body: "The first contact is usually an initial meeting — in person or remote, depending on your preference — where we discuss your matter, I explain the process that the specific case will follow, and what you need to know for the next steps.",
      },
      {
        icon: "chat" as const,
        title: "Ongoing Updates",
        body: "Throughout a case, communication stays clear about where things stand, the options you have, and what to expect next. The aim is for you to feel informed about your matter at every stage, not just at the end of it.",
      },
      {
        icon: "exchange" as const,
        title: "Mediation as an Alternative",
        body: "As an accredited mediator, when a matter is suited to mediation rather than the court route, we will discuss it as an alternative option — always with you deciding which route to take.",
      },
    ],
  },
} as const;

export default function HowWeWork({ locale = "el" }: { locale?: "el" | "en" }) {
  const t = COPY[locale];
  return (
    <section>
      <p className="text-xs font-bold uppercase tracking-wide text-accent">{t.eyebrow}</p>
      <h2 className="mt-1 text-xl font-bold text-ink">{t.title}</h2>

      <ol className="relative mt-8 space-y-8 border-l-2 border-accent-soft/50 pl-9 sm:pl-10">
        {t.steps.map((step, i) => (
          <li key={step.title} className="relative">
            <span className="absolute -left-[2.95rem] top-0 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-surface shadow-sm ring-4 ring-surface sm:-left-[3.15rem] sm:h-11 sm:w-11">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
                {ICONS[step.icon]}
              </svg>
            </span>
            <h3 className="text-base font-bold text-ink">
              <span className="mr-1.5 tabular-nums text-accent-soft">0{i + 1}.</span>
              {step.title}
            </h3>
            <p className="mt-1.5 text-sm text-ink-soft">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
