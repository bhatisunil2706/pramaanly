/** Pramaanly mark: stacked evidence pages with a tick ("one control, many frameworks"). */
export function LogoMark({ size = 24, tone = "ink" }: { size?: number; tone?: "ink" | "white" }) {
  const main = tone === "ink" ? "#1f2a5c" : "#ffffff";
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <rect x="20" y="4" width="34" height="40" rx="7" fill={main} opacity="0.22" />
      <rect x="15" y="11" width="34" height="40" rx="7" fill={main} opacity="0.5" />
      <rect x="10" y="18" width="34" height="40" rx="7" fill={main} />
      <path d="M18.5 38.5l5.5 5.5 11-11.5" fill="none" stroke="#e3a008" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
