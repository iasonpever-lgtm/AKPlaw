import Link from "next/link";

export function CardLink({
  href,
  title,
  blurb,
  eyebrow,
}: {
  href: string;
  title: string;
  blurb: string;
  eyebrow?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-card border border-accent-soft/60 bg-surface p-6 shadow-sm transition-shadow hover:shadow-md focus-visible:shadow-md"
    >
      {eyebrow && <span className="text-xs font-bold uppercase tracking-wide text-accent">{eyebrow}</span>}
      <h3 className="mt-1 text-lg font-bold text-ink group-hover:text-accent">{title}</h3>
      <p className="mt-2 text-sm text-ink-soft">{blurb}</p>
      <span aria-hidden="true" className="mt-4 text-sm font-semibold text-accent">
        →
      </span>
    </Link>
  );
}
