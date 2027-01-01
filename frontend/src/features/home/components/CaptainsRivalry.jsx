import { Lock } from "lucide-react";
import { TeamSwatch } from "../../../components/ui/TeamSwatch";
import { CAPTAINS, PRIVACY_NOTE } from "../homeData";

export function CaptainsRivalry() {
  return (
    <section id="teams" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-team-b-light">
            Head-to-Head
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Two Captains. One Turf.
          </h2>
          <p className="text-sm sm:text-base text-ink-muted">
            Every player belongs permanently to one side. Every weekly series
            adds another chapter to the rivalry.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CAPTAINS.map((captain) => (
            <div
              key={captain.key}
              className="rounded-2xl border border-line bg-card overflow-hidden"
            >
              <div className={`h-1 w-full ${captain.barColor}`} />
              <div className="p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <TeamSwatch
                      team={captain.key}
                      initials={captain.initials}
                      size="lg"
                    />
                    <div>
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wider ${captain.accentText}`}
                      >
                        {captain.label} • {captain.swatchLabel}
                      </span>
                      <h3 className="font-display text-xl font-bold text-ink">
                        {captain.name}
                      </h3>
                      <p className="text-xs text-ink-dim">{captain.role}</p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-ink-muted leading-relaxed">
                  {captain.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Private rosters notice */}
        <div className="mt-6 flex items-center justify-center gap-2.5 rounded-xl border border-line bg-nav px-4 py-3 text-center text-xs sm:text-sm text-ink-muted">
          <Lock className="h-4 w-4 shrink-0 text-ink-dim" />
          <span>{PRIVACY_NOTE.text}</span>
        </div>
      </div>
    </section>
  );
}
