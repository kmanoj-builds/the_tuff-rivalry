import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { LiveBadge } from "../../../components/ui/LiveBadge";
import { TeamSwatch } from "../../../components/ui/TeamSwatch";

function getBallChipClasses(ball) {
  if (ball === "6") {
    return "bg-team-a/25 text-team-a-light border-team-a/60";
  }
  if (ball === "4") {
    return "bg-team-b/20 text-team-b-light border-team-b/50";
  }
  if (ball === "W") {
    return "bg-rose-500/20 text-rose-300 border-rose-500/50";
  }
  return "bg-overlay text-ink-muted border-line";
}

export function LiveMatchPreviewCard({ match }) {
  const { battingTeam, bowlingTeam } = match;

  return (
    <div className="rounded-2xl border border-line bg-card overflow-hidden">
      {/* Top status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-nav px-4 py-3 sm:px-5">
        <div className="flex flex-col">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            {match.seriesLabel}
          </span>
          <span className="text-[11px] text-ink-dim">{match.formatLabel}</span>
        </div>
        <div className="flex items-center gap-2">
          {match.isPreview && (
            <span className="rounded-full border border-line bg-overlay px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-ink-muted">
              Preview
            </span>
          )}
          <LiveBadge label="LIVE" />
        </div>
      </div>

      {/* Team score rows */}
      <div className="divide-y divide-line px-4 sm:px-5">
        <div className="flex items-center justify-between gap-3 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <TeamSwatch team={battingTeam.key} initials={battingTeam.initials} />
            <div className="min-w-0">
              <p className="truncate font-display font-semibold text-ink text-sm sm:text-base">
                {battingTeam.name}
              </p>
              <p className="text-xs text-team-a-light">{battingTeam.status}</p>
            </div>
          </div>
          <div className="text-right tabular-nums shrink-0">
            <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-none">
              {battingTeam.score}
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              {battingTeam.overs} • {battingTeam.runRate}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <TeamSwatch team={bowlingTeam.key} initials={bowlingTeam.initials} />
            <div className="min-w-0">
              <p className="truncate font-display font-semibold text-ink-muted text-sm sm:text-base">
                {bowlingTeam.name}
              </p>
              <p className="text-xs text-ink-dim">{bowlingTeam.status}</p>
            </div>
          </div>
          <p className="font-display text-xl font-semibold text-ink-dim tabular-nums">
            {bowlingTeam.score}
          </p>
        </div>
      </div>

      {/* Current over + viewer link */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-nav px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-dim">
            This Over
          </span>
          <div className="flex items-center gap-1.5">
            {match.thisOver.map((ball, idx) => (
              <span
                key={`${ball}-${idx}`}
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold tabular-nums ${getBallChipClasses(ball)}`}
              >
                {ball}
              </span>
            ))}
          </div>
        </div>

        <Link
          to="/live"
          className="inline-flex items-center gap-1 text-xs font-medium text-team-a-light hover:text-ink transition-colors"
        >
          <span>Full Match View</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
