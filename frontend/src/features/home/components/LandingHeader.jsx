import { useState } from "react";
import { Link } from "react-router-dom";
import { LogIn, Menu, X } from "lucide-react";
import { BrandLogo } from "../../../components/common/BrandLogo";
import { Button } from "../../../components/ui/Button";

const ANCHOR_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#teams", label: "Teams" },
  { href: "#features", label: "Features" },
];

export function LandingHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-nav">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-team-a rounded-lg"
        >
          <BrandLogo size={34} />
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm text-ink-muted"
        >
          {ANCHOR_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
          <Link to="/live" className="hover:text-live transition-colors">
            Live Score
          </Link>
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/invite"
            className="text-sm text-ink-muted hover:text-ink transition-colors"
          >
            Invitation Access
          </Link>
          <Button to="/login" size="sm" variant="primary">
            <span>Member Login</span>
            <LogIn className="h-3.5 w-3.5" />
          </Button>
        </div>

        {/* Mobile actions */}
        <div className="flex md:hidden items-center gap-2">
          <Button to="/login" size="sm" variant="primary">
            Login
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-card text-ink hover:bg-overlay transition-colors"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-line bg-nav px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {ANCHOR_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-ink-muted hover:bg-overlay hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/live"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm text-live hover:bg-overlay transition-colors"
            >
              Live Score
            </Link>
            <Link
              to="/invite"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm text-ink-muted hover:bg-overlay hover:text-ink transition-colors"
            >
              Invitation Access
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
