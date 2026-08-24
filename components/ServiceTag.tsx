import type { ServiceType } from "@/content/types";
import { SERVICE_TYPE_LABEL, SERVICE_TYPE_LABEL_EN } from "@/content/types";

// Visual tag for the advisory / litigation / out-of-court / mixed
// distinction called for across every service list. Deliberately uses
// neutral ink tones plus the brand accent rather than red/amber/green —
// none of these states are "good" or "bad", so semantic status colors
// would misrepresent them. The text label is always present, never color
// alone, so the distinction reads fine without color vision.
const STYLES: Record<ServiceType, string> = {
  advisory: "bg-accent-soft/25 text-ink border-accent-soft",
  "out-of-court": "bg-bg-alt text-ink border-accent-soft",
  litigation: "bg-surface text-ink border-ink-soft",
  mixed: "bg-surface text-ink border-accent",
};

export default function ServiceTag({ type, locale = "el" }: { type: ServiceType; locale?: "el" | "en" }) {
  const label = locale === "en" ? SERVICE_TYPE_LABEL_EN[type] : SERVICE_TYPE_LABEL[type];
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${STYLES[type]}`}
    >
      {label}
    </span>
  );
}
