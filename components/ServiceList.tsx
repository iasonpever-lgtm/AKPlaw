import type { ServiceItem, ServiceType } from "@/content/types";
import { SERVICE_TYPE_LABEL, SERVICE_TYPE_LABEL_EN } from "@/content/types";
import ServiceTag from "./ServiceTag";

const ORDER: ServiceType[] = ["advisory", "out-of-court", "mixed", "litigation"];

const GROUP_HINT = {
  el: {
    advisory: "Θέματα που κλείνουν με σύνταξη εγγράφου ή συμβουλευτική εργασία, χωρίς δικαστήριο.",
    "out-of-court": "Θέματα που επιλύονται με εξώδικη ή διοικητική διαδικασία.",
    mixed: "Θέματα που μπορεί να ολοκληρωθούν εξωδικαστικά ή να απαιτήσουν δικαστική οδό, ανάλογα με την περίπτωση.",
    litigation: "Θέματα που κατά κανόνα προχωρούν ενώπιον δικαστηρίου.",
  },
  en: {
    advisory: "Matters resolved through drafting or advisory work, without going to court.",
    "out-of-court": "Matters resolved through an out-of-court or administrative process.",
    mixed: "Matters that may be resolved out of court or may require litigation, depending on the case.",
    litigation: "Matters that typically proceed before a court.",
  },
} as const;

export default function ServiceList({ services, locale = "el" }: { services: ServiceItem[]; locale?: "el" | "en" }) {
  const groups = ORDER.map((type) => ({ type, items: services.filter((s) => s.type === type) })).filter((g) => g.items.length > 0);
  const labels = locale === "en" ? SERVICE_TYPE_LABEL_EN : SERVICE_TYPE_LABEL;

  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <div key={group.type}>
          <div className="flex items-baseline gap-3">
            <h3 className="text-base font-bold text-ink">{labels[group.type]}</h3>
            <ServiceTag type={group.type} locale={locale} />
          </div>
          <p className="mt-1 text-sm text-ink-soft">{GROUP_HINT[locale][group.type]}</p>
          <ul className="mt-3 space-y-2">
            {group.items.map((item) => (
              <li
                key={item.name}
                className="rounded-card border border-accent-soft/50 bg-surface px-4 py-3 text-sm text-ink"
              >
                {locale === "en" && item.nameEn ? item.nameEn : item.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
