// Purely decorative abstract geometric accent in the brand palette — used in
// place of stock legal iconography (gavels, scales) per the design brief.
export default function GeometricAccent({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="300" cy="120" r="110" fill="var(--accent-soft)" opacity="0.35" />
      <circle cx="120" cy="280" r="70" fill="var(--accent)" opacity="0.18" />
      <path
        d="M40 60 L200 60"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M40 90 L150 90"
        stroke="var(--accent-soft)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="230" y="260" width="90" height="90" rx="12" fill="none" stroke="var(--accent)" strokeWidth="2.5" opacity="0.6" />
      <circle cx="60" cy="200" r="4" fill="var(--accent)" />
      <circle cx="90" cy="230" r="4" fill="var(--accent-soft)" />
      <circle cx="60" cy="260" r="4" fill="var(--accent)" />
    </svg>
  );
}
