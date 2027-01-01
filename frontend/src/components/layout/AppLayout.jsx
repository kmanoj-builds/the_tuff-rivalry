import { Link, Outlet } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/series", label: "Series" },
  { to: "/matches", label: "Matches" },
  { to: "/players", label: "Players" },
  { to: "/stats", label: "Stats" },
  { to: "/gallery", label: "Gallery" },
];

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <Link to="/" className="font-bold tracking-tight text-emerald-400">
            TURF RIVALRY
          </Link>
          <nav className="hidden sm:flex items-center gap-4 text-sm text-slate-300">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="hover:text-emerald-400 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>

      <footer className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        Every match tells a story. Every rivalry creates history.
      </footer>
    </div>
  );
}
