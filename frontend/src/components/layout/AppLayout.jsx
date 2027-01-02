import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";
import { LogOut, Menu, X } from "lucide-react";
import { BrandLogo } from "../common/BrandLogo";
import { useLogoutMutation } from "../../features/auth/authApi";

const navItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/series", label: "Series" },
  { to: "/matches", label: "Matches" },
  { to: "/players", label: "Players" },
  { to: "/stats", label: "Stats" },
  { to: "/gallery", label: "Gallery" },
];

export function AppLayout() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [logout, { isLoading }] = useLogoutMutation();

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <header className="border-b border-line bg-nav sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/dashboard" className="shrink-0">
            <BrandLogo size={30} />
          </Link>

          <nav className="hidden md:flex items-center gap-5 text-sm text-ink-muted">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `transition-colors ${isActive ? "font-semibold text-team-a-light" : "hover:text-ink text-ink-muted"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen((open) => !open)}
              aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileNavOpen}
              className="md:hidden inline-flex items-center justify-center rounded-lg border border-line bg-overlay p-2 text-ink hover:bg-line/70"
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            {user && (
              <div className="hidden sm:flex flex-col items-end leading-tight">
                <span className="text-xs font-medium text-ink">
                  {user.firstName} {user.lastName}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-team-a-light">
                  {user.role}
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-overlay px-3 py-1.5 text-xs font-medium text-ink hover:bg-line/70 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{isLoading ? "Leaving..." : "Logout"}</span>
            </button>
          </div>
        </div>
      </header>

      {mobileNavOpen && (
        <nav className="md:hidden border-b border-line bg-nav px-4 py-3">
          <div className="mx-auto max-w-6xl grid grid-cols-2 gap-2 text-sm">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileNavOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg border px-3 py-2.5 ${isActive ? "border-team-a/50 bg-team-a/10 text-team-a-light" : "border-line bg-overlay text-ink-muted hover:text-ink hover:bg-line/70"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-nav py-4 text-center text-xs text-ink-dim">
        Every match tells a story. Every rivalry creates history.
      </footer>
    </div>
  );
}
