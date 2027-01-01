export function TeamSwatch({ team = "A", initials, size = "md" }) {
  const sizeClass =
    size === "lg"
      ? "h-12 w-12 text-base"
      : size === "sm"
        ? "h-6 w-6 text-[10px]"
        : "h-9 w-9 text-xs";

  const colorClass =
    team === "A"
      ? "bg-team-a/20 text-team-a-light border-team-a/60"
      : "bg-team-b/20 text-team-b-light border-team-b/60";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border font-display font-bold tracking-tight ${sizeClass} ${colorClass}`}
      aria-hidden="true"
    >
      {initials || (team === "A" ? "DV" : "KK")}
    </span>
  );
}
