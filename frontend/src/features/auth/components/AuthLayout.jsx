import { Link } from "react-router-dom";
import { ArrowLeft, Radio } from "lucide-react";
import { BrandLogo } from "../../../components/common/BrandLogo";
import { TeamSwatch } from "../../../components/ui/TeamSwatch";

export function AuthLayout({ children, panelHeading, panelSubtitle }) {
  return (
    <div className="min-h-screen bg-canvas text-ink grid grid-cols-1 lg:grid-cols-12">
      {/* Left brand panel (desktop) */}
      <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between border-r border-line bg-nav p-10 xl:p-12">
        <Link to="/" className="w-fit rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-team-a">
          <BrandLogo size={36} subtitle="Private Cricket Community" />
        </Link>

        <div className="space-y-6">
          <h1 className="font-display text-3xl xl:text-4xl font-bold tracking-tight text-ink leading-tight">
            {panelHeading || (
              <>
                Every match tells a story.{" "}
                <span className="text-team-a-light">
                  Every rivalry creates history.
                </span>
              </>
            )}
          </h1>
          <p className="text-sm xl:text-base text-ink-muted leading-relaxed max-w-md">
            {panelSubtitle ||
              "Sign in to access weekly series, live ball-by-ball scoring, career statistics, automatic awards, and our shared matchday gallery."}
          </p>

          {/* Compact team rivalry strip */}
          <div className="rounded-2xl border border-line bg-card p-4 flex items-center justify-between gap-4 max-w-md">
            <div className="flex items-center gap-2.5">
              <TeamSwatch team="A" initials="DV" size="sm" />
              <span className="text-xs font-semibold text-ink">
                Dravid Vishwa
              </span>
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-dim">
              VS
            </span>
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold text-ink">Kishore</span>
              <TeamSwatch team="B" initials="KK" size="sm" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-ink-dim">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/live"
            className="inline-flex items-center gap-1.5 text-live hover:underline"
          >
            <Radio className="h-3.5 w-3.5" />
            <span>Live Score (Guest)</span>
          </Link>
        </div>
      </aside>

      {/* Right form column */}
      <main className="lg:col-span-7 flex flex-col justify-between px-4 py-6 sm:px-8 lg:px-12">
        {/* Mobile header */}
        <div className="flex items-center justify-between lg:hidden mb-8">
          <Link to="/">
            <BrandLogo size={32} />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center py-4">
          <div className="w-full max-w-md">{children}</div>
        </div>

        {/* Mobile guest footer */}
        <div className="lg:hidden mt-8 pt-4 border-t border-line flex items-center justify-center">
          <Link
            to="/live"
            className="inline-flex items-center gap-1.5 text-xs text-live hover:underline"
          >
            <Radio className="h-3.5 w-3.5" />
            <span>View Live Score (Guest Access)</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
