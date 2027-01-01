import { PLATFORM_FEATURES } from "../homeData";

export function PlatformFeatures() {
  return (
    <section id="features" className="border-b border-line bg-nav/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-team-a-light">
            Platform Features
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Broadcast-grade tools for our private league.
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Purpose-built around how our community actually plays—from live
            delivery tracking to automatic Orange &amp; Purple Cap leaderboards.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORM_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-line bg-card p-6 transition-colors hover:border-line-subtle"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-overlay text-team-a-light">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
