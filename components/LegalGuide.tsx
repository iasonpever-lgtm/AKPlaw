"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { DocumentIcon, HomeIcon, PeopleIcon, BriefcaseIcon } from "./HeroQuickLink";

// "Νομικός Οδηγός" / "Legal Guide" — a short topic-pick-then-questions
// wizard that ends in a "what to discuss / what to bring" preparation
// summary (2026-12-26 request, inspired by a peer firm's own "Τι μπορώ να
// κάνω;" guide, restructured to AKP's own four practice areas rather than
// the peer's eight topics). Placed on the Επικοινωνία/Contact page, below
// Κλείστε Ραντεβού/Book an Appointment.
//
// Deliberately NOT legal advice: it never estimates deadlines or gives an
// opinion on a case, only prepares the client for the first meeting — same
// spirit as the peer's own disclaimer, in AKP's own words below. Answers
// live only in this browser tab; nothing is sent or stored anywhere.

type Locale = "el" | "en";

type StepOption = { id: string; label: Record<Locale, string> };
type Step = { id: string; question: Record<Locale, string>; options: StepOption[] };

type GuideResult = {
  discussion: Record<Locale, string[]>;
  documents: Record<Locale, string[]>;
  costCalculatorLabel?: Record<Locale, string>;
};

type Topic = {
  id: string;
  icon: ReactNode;
  label: Record<Locale, string>;
  blurb: Record<Locale, string>;
  steps: Step[];
  resolve: (answers: Record<string, string>) => GuideResult;
};

const TOPICS: Topic[] = [
  {
    id: "family",
    icon: <PeopleIcon />,
    label: { el: "Οικογένεια", en: "Family" },
    blurb: { el: "Θέλω διαζύγιο", en: "I want a divorce" },
    steps: [
      {
        id: "agreement",
        question: { el: "Υπάρχει συμφωνία για τη λύση του γάμου;", en: "Is there agreement to dissolve the marriage?" },
        options: [
          { id: "yes", label: { el: "Ναι", en: "Yes" } },
          { id: "no", label: { el: "Όχι", en: "No" } },
          { id: "undecided", label: { el: "Δεν έχουμε συζητήσει ακόμη", en: "We haven't discussed it yet" } },
        ],
      },
      {
        id: "children",
        question: { el: "Υπάρχουν ανήλικα τέκνα;", en: "Are there minor children?" },
        options: [
          { id: "yes", label: { el: "Ναι", en: "Yes" } },
          { id: "no", label: { el: "Όχι", en: "No" } },
        ],
      },
    ],
    resolve: (a) => {
      const hasChildren = a.children === "yes";
      const base: Record<Locale, string[]> =
        a.agreement === "yes"
          ? {
              el: [
                "Ποια θέματα έχετε ήδη συμφωνήσει και ποια χρειάζονται ακόμη συζήτηση.",
                "Τα βήματα της συναινετικής διαδικασίας διαζυγίου.",
              ],
              en: [
                "Which issues you've already agreed on and which still need discussion.",
                "The steps of the consensual divorce process.",
              ],
            }
          : a.agreement === "no"
          ? {
              el: [
                "Το ιστορικό και οι λόγοι της διάστασης.",
                "Τυχόν περιουσιακά ή οικονομικά ζητήματα προς διευθέτηση.",
              ],
              en: ["The history and reasons for the separation.", "Any property or financial matters to resolve."],
            }
          : {
              el: [
                "Τι θα θέλατε να πετύχετε μέσα από τη διαδικασία.",
                "Αν υπάρχει περιθώριο για συναινετική λύση.",
              ],
              en: ["What you'd like the process to achieve.", "Whether a consensual route looks possible."],
            };
      if (hasChildren) {
        base.el.push("Ρύθμιση επιμέλειας, επικοινωνίας και διατροφής των τέκνων.");
        base.en.push("Settling custody, contact, and maintenance for the children.");
      }
      const documents: Record<Locale, string[]> = {
        el: ["Ληξιαρχική πράξη γάμου", "Πιστοποιητικό οικογενειακής κατάστασης"],
        en: ["Marriage certificate", "Family status certificate"],
      };
      if (hasChildren) {
        documents.el.push("Στοιχεία δαπανών και τρέχουσας φροντίδας των τέκνων");
        documents.en.push("Details of children's expenses and current care arrangements");
      }
      if (a.agreement === "yes") {
        documents.el.push("Τυχόν προσχέδιο συμφωνίας, αν υπάρχει");
        documents.en.push("Any draft agreement, if one exists");
      }
      return {
        discussion: base,
        documents,
        costCalculatorLabel:
          a.agreement === "yes"
            ? { el: "Συναινετικό Διαζύγιο", en: "Consensual Divorce" }
            : hasChildren
            ? { el: "Επιμέλεια & Επικοινωνία Τέκνων", en: "Child Custody & Contact" }
            : { el: "Συναινετικό Διαζύγιο", en: "Consensual Divorce" },
      };
    },
  },
  {
    id: "inheritance",
    icon: <DocumentIcon />,
    label: { el: "Κληρονομικά", en: "Inheritance" },
    blurb: { el: "Έχω κληρονομικό ζήτημα", en: "I have an inheritance matter" },
    steps: [
      {
        id: "will",
        question: { el: "Ο κληρονομούμενος άφησε διαθήκη;", en: "Did the deceased leave a will?" },
        options: [
          { id: "yes", label: { el: "Ναι", en: "Yes" } },
          { id: "no", label: { el: "Όχι", en: "No" } },
          { id: "unsure", label: { el: "Δεν γνωρίζω", en: "I don't know" } },
        ],
      },
      {
        id: "heirs",
        question: {
          el: "Υπάρχει συμφωνία μεταξύ των κληρονόμων;",
          en: "Is there agreement among the heirs?",
        },
        options: [
          { id: "yes", label: { el: "Ναι", en: "Yes" } },
          { id: "no", label: { el: "Όχι", en: "No" } },
          { id: "single", label: { el: "Είμαι ο μόνος κληρονόμος", en: "I'm the only heir" } },
        ],
      },
    ],
    resolve: (a) => {
      const discussion: Record<Locale, string[]> = {
        el: ["Η προθεσμία 4 μηνών (ή 1 έτους για κατοίκους εξωτερικού) για αποδοχή ή αποποίηση."],
        en: ["The 4-month deadline (1 year for heirs living abroad) to accept or renounce."],
      };
      if (a.will === "yes") {
        discussion.el.push("Η διαδικασία δημοσίευσης της διαθήκης.");
        discussion.en.push("The process for publishing the will.");
      } else if (a.will === "unsure") {
        discussion.el.push("Πώς να ελέγξετε αν υπάρχει καταχωρημένη διαθήκη.");
        discussion.en.push("How to check whether a will was registered.");
      }
      if (a.heirs === "no") {
        discussion.el.push("Πιθανή ανάγκη δικαστικής επίλυσης της κληρονομικής διαφοράς.");
        discussion.en.push("The possible need to resolve the inheritance dispute in court.");
      }
      const documents: Record<Locale, string[]> = {
        el: ["Ληξιαρχική πράξη θανάτου", "Πιστοποιητικό εγγυτέρων συγγενών", "Στοιχεία περιουσιακών στοιχείων (ακίνητα, καταθέσεις κ.ά.)"],
        en: ["Death certificate", "Certificate of next of kin", "Details of the estate's assets (property, bank accounts, etc.)"],
      };
      if (a.will === "yes") {
        documents.el.push("Αντίγραφο της διαθήκης, αν το έχετε");
        documents.en.push("A copy of the will, if you have it");
      }
      return {
        discussion,
        documents,
        costCalculatorLabel: { el: "Αποδοχή Κληρονομιάς", en: "Acceptance of Inheritance" },
      };
    },
  },
  {
    id: "real-estate",
    icon: <HomeIcon />,
    label: { el: "Ακίνητα", en: "Real Estate" },
    blurb: { el: "Αγοραπωλησία ή μίσθωση ακινήτου", en: "Buying, selling, or leasing property" },
    steps: [
      {
        id: "matter",
        question: { el: "Τι αφορά η υπόθεσή σας;", en: "What is your matter about?" },
        options: [
          { id: "purchase", label: { el: "Αγοραπωλησία ακινήτου", en: "Property sale/purchase" } },
          { id: "lease", label: { el: "Μίσθωση (ενοικίαση)", en: "A lease (rental)" } },
          { id: "dispute", label: { el: "Ιδιοκτησιακή διαφορά", en: "An ownership dispute" } },
        ],
      },
    ],
    resolve: (a) => {
      if (a.matter === "lease") {
        return {
          discussion: {
            el: ["Οι βασικοί όροι της μίσθωσης.", "Υποχρεώσεις ιδιοκτήτη και μισθωτή.", "Τι γίνεται σε περίπτωση καθυστέρησης ενοικίου."],
            en: ["The lease's key terms.", "Landlord and tenant obligations.", "What happens if rent is paid late."],
          },
          documents: {
            el: ["Μισθωτήριο συμβόλαιο, αν υπάρχει ήδη", "Αποδείξεις πληρωμής ενοικίου"],
            en: ["The lease agreement, if one already exists", "Rent payment receipts"],
          },
        };
      }
      if (a.matter === "dispute") {
        return {
          discussion: {
            el: ["Το ιστορικό και τα στοιχεία της διαφοράς.", "Τυχόν προηγούμενη αλληλογραφία ή οχλήσεις."],
            en: ["The history and facts of the dispute.", "Any prior correspondence or notices."],
          },
          documents: {
            el: ["Τίτλοι ιδιοκτησίας του ακινήτου", "Σχετική αλληλογραφία ή έγγραφα της διαφοράς"],
            en: ["Property title documents", "Relevant correspondence or documents about the dispute"],
          },
        };
      }
      return {
        discussion: {
          el: ["Έλεγχος τίτλων ιδιοκτησίας και τυχόν βαρών.", "Τα στάδια από το προσύμφωνο έως το συμβόλαιο.", "Φορολογικά και κόστη μεταβίβασης."],
          en: ["Checking title and any encumbrances.", "The stages from preliminary agreement to final contract.", "Transfer taxes and costs."],
        },
        documents: {
          el: ["Τίτλοι ιδιοκτησίας του ακινήτου", "Πρόσφατο πιστοποιητικό ΕΝΦΙΑ / Ε9", "Στοιχεία του άλλου συμβαλλόμενου μέρους"],
          en: ["Property title documents", "A recent ENFIA / E9 certificate", "Details of the other party"],
        },
        costCalculatorLabel: { el: "Αγοραπωλησία Ακινήτου", en: "Property Sale/Purchase" },
      };
    },
  },
  {
    id: "corporate",
    icon: <BriefcaseIcon />,
    label: { el: "Εταιρικό", en: "Corporate" },
    blurb: { el: "Σύσταση εταιρείας ή εμπορική σύμβαση", en: "Setting up a company or a commercial contract" },
    steps: [
      {
        id: "matter",
        question: { el: "Τι χρειάζεστε;", en: "What do you need?" },
        options: [
          { id: "formation", label: { el: "Σύσταση εταιρείας", en: "Company formation" } },
          { id: "contract", label: { el: "Σύνταξη ή έλεγχος σύμβασης", en: "Drafting or reviewing a contract" } },
          { id: "dispute", label: { el: "Εταιρική ή εμπορική διαφορά", en: "A corporate/commercial dispute" } },
        ],
      },
    ],
    resolve: (a) => {
      if (a.matter === "contract") {
        return {
          discussion: {
            el: ["Το αντικείμενο και τα μέρη της σύμβασης.", "Σημεία που θέλετε να διασφαλιστούν ή να αναδιατυπωθούν."],
            en: ["The subject matter and parties to the contract.", "Points you want protected or reworded."],
          },
          documents: {
            el: ["Προσχέδιο σύμβασης, αν υπάρχει", "Στοιχεία των συμβαλλομένων μερών"],
            en: ["A draft of the contract, if one exists", "Details of the contracting parties"],
          },
        };
      }
      if (a.matter === "dispute") {
        return {
          discussion: {
            el: ["Το ιστορικό και τα στοιχεία της διαφοράς.", "Τυχόν προηγούμενη αλληλογραφία μεταξύ των μερών."],
            en: ["The history and facts of the dispute.", "Any prior correspondence between the parties."],
          },
          documents: {
            el: ["Σχετικές συμβάσεις ή συμφωνίες", "Αλληλογραφία ή έγγραφα της διαφοράς"],
            en: ["Relevant contracts or agreements", "Correspondence or documents about the dispute"],
          },
        };
      }
      return {
        discussion: {
          el: ["Η νομική μορφή που ταιριάζει στις ανάγκες σας (π.χ. ΙΚΕ, ΕΠΕ, ΑΕ).", "Εταίροι, μετοχικό κεφάλαιο και διοίκηση."],
          en: ["The legal form that suits your needs (e.g. private company, LLC, SA).", "Partners, share capital, and management."],
        },
        documents: {
          el: ["Στοιχεία ταυτότητας των ιδρυτικών μελών", "Βασικές γραμμές του καταστατικού, αν έχετε ήδη σκεφτεί κάποιες"],
          en: ["ID details of the founding members", "A basic outline of the articles of association, if you've already thought some through"],
        },
      };
    },
  },
];

const COPY = {
  el: {
    pickTopic: "Τι σας απασχολεί;",
    questionLabel: "Ερώτηση",
    back: "Πίσω",
    startOver: "Από την αρχή",
    resultTitle: "Η προετοιμασία σας",
    discussionTitle: "Τι να συζητήσετε",
    documentsTitle: "Έγγραφα για τη συνάντηση",
    costCrossSell: (label: string) => `Για ενδεικτικό κόστος, δείτε την κατηγορία «${label}» στον Υπολογισμό Κόστους.`,
    costCrossSellLink: "Υπολογισμός Κόστους →",
    ctaButton: "Κλείστε Ραντεβού",
    disclaimer:
      "Ο οδηγός προετοιμάζει τη συνάντηση και δεν αποτελεί νομική συμβουλή ούτε υπολογίζει προθεσμίες. Οι απαντήσεις σας δεν αποθηκεύονται — μένουν μόνο σε αυτή την καρτέλα του browser.",
  },
  en: {
    pickTopic: "What's on your mind?",
    questionLabel: "Question",
    back: "Back",
    startOver: "Start over",
    resultTitle: "Your preparation",
    discussionTitle: "What to discuss",
    documentsTitle: "Documents for the meeting",
    costCrossSell: (label: string) => `For an estimated fee, see the "${label}" category in the Cost Calculator.`,
    costCrossSellLink: "Cost Calculator →",
    ctaButton: "Book an Appointment",
    disclaimer:
      "This guide prepares you for the meeting — it is not legal advice and does not calculate deadlines. Your answers aren't saved anywhere; they only live in this browser tab.",
  },
} as const;

export default function LegalGuide({ locale }: { locale: Locale }) {
  const [topicId, setTopicId] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const t = COPY[locale];
  const costCalcHref = locale === "el" ? "/epikoinonia#ypologismos-kostous" : "/en/contact#cost-calculator";
  const contactHref = locale === "el" ? "#kleiste-rantevou" : "#book-appointment";

  const topic = topicId ? TOPICS.find((x) => x.id === topicId)! : null;
  const step = topic ? topic.steps[stepIndex] : null;
  const isDone = topic ? stepIndex >= topic.steps.length : false;

  function pickTopic(id: string) {
    setTopicId(id);
    setStepIndex(0);
    setAnswers({});
  }

  function answer(stepId: string, optionId: string) {
    setAnswers((a) => ({ ...a, [stepId]: optionId }));
    setStepIndex((i) => i + 1);
  }

  function reset() {
    setTopicId(null);
    setStepIndex(0);
    setAnswers({});
  }

  function goBack() {
    if (stepIndex > 0) setStepIndex((i) => i - 1);
    else reset();
  }

  if (!topic) {
    return (
      <div className="rounded-card border border-accent-soft/60 bg-surface p-6 shadow-sm sm:p-8">
        <p className="text-sm font-bold text-ink">{t.pickTopic}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {TOPICS.map((tp) => (
            <button
              key={tp.id}
              type="button"
              onClick={() => pickTopic(tp.id)}
              className="group flex items-center gap-4 rounded-2xl border border-accent-soft/60 bg-bg-alt p-4 text-left transition-shadow hover:shadow-md"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft/40 text-accent">
                {tp.icon}
              </span>
              <span className="flex-1">
                <span className="block text-xs font-bold uppercase tracking-wide text-accent">{tp.label[locale]}</span>
                <span className="block text-sm font-bold text-ink">{tp.blurb[locale]}</span>
              </span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-card border border-accent-soft/60 bg-surface p-6 shadow-sm sm:p-8">
      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wide text-accent">
        <button type="button" onClick={goBack} className="hover:underline">
          ← {t.back}
        </button>
        <button type="button" onClick={reset} className="hover:underline">
          {t.startOver}
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="flex items-center gap-2 text-sm font-bold text-ink">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-soft/40 text-accent">
            {topic.icon}
          </span>
          {topic.label[locale]}
        </p>
        {!isDone && (
          <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">
            {t.questionLabel} {stepIndex + 1}
          </p>
        )}
      </div>

      <div className="mt-2 flex gap-1.5">
        {topic.steps.map((_, i) => (
          <span
            key={i}
            className={`h-1 flex-1 rounded-full ${i <= stepIndex || isDone ? "bg-accent" : "bg-accent-soft/40"}`}
          />
        ))}
      </div>

      {!isDone && step && (
        <div className="mt-6">
          <h3 className="text-xl font-bold text-ink">{step.question[locale]}</h3>
          <div className="mt-4 space-y-2">
            {step.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => answer(step.id, opt.id)}
                className="group flex w-full items-center justify-between rounded-lg border border-accent-soft/60 bg-bg-alt px-4 py-3 text-left text-sm font-semibold text-ink transition-colors hover:border-accent"
              >
                {opt.label[locale]}
                <span aria-hidden="true" className="text-ink-soft transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {isDone &&
        (() => {
          const result = topic.resolve(answers);
          return (
            <div className="mt-6">
              <h3 className="text-xl font-bold text-ink">{t.resultTitle}</h3>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-bold text-ink">{t.discussionTitle}</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
                    {result.discussion[locale].map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{t.documentsTitle}</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
                    {result.documents[locale].map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {result.costCalculatorLabel && (
                <p className="mt-6 border-t border-accent-soft/40 pt-4 text-sm text-ink-soft">
                  {t.costCrossSell(result.costCalculatorLabel[locale])}{" "}
                  <Link href={costCalcHref} className="font-bold text-accent hover:underline">
                    {t.costCrossSellLink}
                  </Link>
                </p>
              )}

              <Link
                href={contactHref}
                className="mt-6 inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-surface hover:opacity-90"
              >
                {t.ctaButton}
              </Link>
            </div>
          );
        })()}

      <p className="mt-6 border-t border-accent-soft/40 pt-4 text-xs leading-relaxed text-ink-soft">
        {t.disclaimer}
      </p>
    </div>
  );
}
