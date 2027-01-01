import { COMMUNITY_PILLARS } from "../homeData";

export function CommunityPillars() {
  return (
    <section id="about" className="border-b border-line bg-nav/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-team-a-light">
            The Community
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Built for friends who take their weekend cricket seriously.
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Turf Rivalry is a private community of friends playing regular
            tennis-ball cricket matches. Every session is tracked, archived, and
            celebrated across seven core pillars.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMMUNITY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-line bg-card p-5 transition-colors hover:border-line-subtle"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-overlay text-team-a-light">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
