import Link from "next/link";

// EN/GR toggle used across the whole site. Takes explicit hrefs for both
// sides rather than deriving them from the current path — every page
// already knows its own Greek and English equivalents (from its Pillar/
// SubPage data, or hard-coded for one-off pages like Home/Contact), so
// pathname-parsing would just be an indirect way of expressing the same
// thing with more room for mismatches.
export default function LocaleSwitch({
  locale,
  elHref,
  enHref,
}: {
  locale: "el" | "en";
  elHref: string;
  enHref: string;
}) {
  return (
    <div className="flex items-center overflow-hidden rounded-full border border-accent-soft text-xs font-semibold">
      <Link
        href={elHref}
        aria-current={locale === "el" ? "page" : undefined}
        className={`px-2.5 py-1.5 ${locale === "el" ? "bg-accent text-surface" : "text-ink hover:bg-bg-alt"}`}
      >
        ΕΛ
      </Link>
      <Link
        href={enHref}
        aria-current={locale === "en" ? "page" : undefined}
        className={`px-2.5 py-1.5 ${locale === "en" ? "bg-accent text-surface" : "text-ink hover:bg-bg-alt"}`}
      >
        EN
      </Link>
    </div>
  );
}
