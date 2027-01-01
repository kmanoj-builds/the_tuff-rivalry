export function LiveBadge({ label = "LIVE", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-live bg-live/12 border border-live/25 ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-live animate-pulse" />
      {label}
    </span>
  );
}
