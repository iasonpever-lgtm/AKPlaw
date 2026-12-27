import Link from "next/link";

const COPY = {
  el: {
    eyebrow: "Η ταυτότητά μας",
    mission: {
      label: "Η Αποστολή μας",
      quote:
        "Η AKP Law Office υπερασπίζεται με άμεσο και ανθρώπινο τρόπο όσους βρίσκονται στην πιο αδύναμη πλευρά μιας διαφοράς. Κάθε υπόθεση αντιμετωπίζεται όχι ως φάκελος, αλλά ως δικό μας πρόβλημα, με τεχνική επάρκεια και πραγματική συμπαράσταση σε κάθε βήμα.",
      download: "/downloads/akp-mission-el.pdf",
      downloadLabel: "Λήψη της Αποστολής (PDF)",
    },
    vision: {
      label: "Το Όραμά μας",
      quote:
        "Να μείνει η AKP Law Office γνωστή ως το γραφείο που αντιμετωπίζει κάθε υπόθεση σαν να είναι δική μας.",
      download: "/downloads/akp-vision-el.pdf",
      downloadLabel: "Λήψη του Οράματος (PDF)",
    },
  },
  en: {
    eyebrow: "Who we are",
    mission: {
      label: "Our Mission",
      quote:
        "AKP Law Office defends, directly and humanely, those who find themselves on the weaker side of a dispute. Every case is treated not as a file, but as our own problem — with technical rigour and genuine solidarity at every step.",
      download: "/downloads/akp-mission-en.pdf",
      downloadLabel: "Download the Mission (PDF)",
    },
    vision: {
      label: "Our Vision",
      quote: "To be known as the firm that treats every case as if it were our own.",
      download: "/downloads/akp-vision-en.pdf",
      downloadLabel: "Download the Vision (PDF)",
    },
  },
} as const;

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 3v9.5" />
      <path d="M6 9.25 10 13l4-3.75" />
      <path d="M4 15.5v1a1.5 1.5 0 0 0 1.5 1.5h9a1.5 1.5 0 0 0 1.5-1.5v-1" />
    </svg>
  );
}

function StatementCard({
  label,
  quote,
  download,
  downloadLabel,
}: {
  label: string;
  quote: string;
  download: string;
  downloadLabel: string;
}) {
  return (
    <div className="relative flex flex-col rounded-card border border-accent-soft/60 bg-bg-alt p-6 sm:p-8">
      <span aria-hidden="true" className="font-serif text-5xl leading-none text-accent-soft sm:text-6xl">
        &#8220;
      </span>
      <p className="mt-1 text-xs font-bold uppercase tracking-wide text-accent">{label}</p>
      <p className="prose-body mt-3 flex-1 text-base italic text-ink sm:text-[1.05rem]">{quote}</p>
      <Link
        href={download}
        download
        className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-accent px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent hover:text-surface"
      >
        <DownloadIcon />
        {downloadLabel}
      </Link>
    </div>
  );
}

export default function MissionVisionCards({ locale = "el" }: { locale?: "el" | "en" }) {
  const t = COPY[locale];
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-wide text-accent">{t.eyebrow}</p>
      <div className="mt-4 grid gap-6 sm:grid-cols-2">
        <StatementCard
          label={t.mission.label}
          quote={t.mission.quote}
          download={t.mission.download}
          downloadLabel={t.mission.downloadLabel}
        />
        <StatementCard
          label={t.vision.label}
          quote={t.vision.quote}
          download={t.vision.download}
          downloadLabel={t.vision.downloadLabel}
        />
      </div>
    </div>
  );
}
