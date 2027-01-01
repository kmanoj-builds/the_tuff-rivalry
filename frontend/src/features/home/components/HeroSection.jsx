import { ArrowRight, Lock, Radio } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { LiveMatchPreviewCard } from "./LiveMatchPreviewCard";
import { PREVIEW_LIVE_MATCH } from "../homeData";

export function HeroSection() {
  return (
    <section id="home" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column — copy & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-team-a-light">
              <Lock className="h-3 w-3" />
              Private Cricket Community
            </span>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink leading-[1.12]">
              Every match tells a story.{" "}
              <span className="text-team-a-light">
                Every rivalry creates history.
              </span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-ink-muted leading-relaxed">
              Cricket is more than a game. Every match creates memories, every
              player contributes to the rivalry, and every performance becomes
              part of our history.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Button to="/login" size="lg" variant="primary">
                <span>Enter Community (Login)</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/live" size="lg" variant="secondary">
                <Radio className="h-4 w-4 text-live" />
                <span>View Live Score</span>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-ink-dim">
              <span>Weekly Sessions</span>
              <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
              <span>2 Permanent Teams</span>
              <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
              <span>Ball-by-Ball Live Scorecard</span>
            </div>
          </div>

          {/* Right column — live match preview card */}
          <div className="lg:col-span-5">
            <LiveMatchPreviewCard match={PREVIEW_LIVE_MATCH} />
          </div>
        </div>
      </div>
    </section>
  );
}
