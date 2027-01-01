import { ArrowRight } from "lucide-react";
import { BrandLogo } from "../../../components/common/BrandLogo";
import { Button } from "../../../components/ui/Button";

export function LandingFooter() {
  return (
    <footer className="bg-canvas">
      {/* CTA banner */}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="rounded-2xl border border-line bg-card p-8 sm:p-12 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Ready for the next matchday?
          </h2>
          <p className="mx-auto max-w-lg text-sm sm:text-base text-ink-muted">
            Sign in with your community account to track live matches, view
            career stats, and relive every weekly series.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <Button to="/login" size="lg" variant="primary">
              <span>Member Login</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/invite" size="lg" variant="secondary">
              Have an Invitation?
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-line bg-nav">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <BrandLogo size={28} subtitle="Private Cricket Community" />
          <p className="text-xs text-ink-dim text-center sm:text-right">
            Every match tells a story. Every rivalry creates history.
          </p>
        </div>
      </div>
    </footer>
  );
}
