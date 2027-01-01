import { useGetHealthQuery } from "../../services/api";

export function DashboardPage() {
  const { data, isLoading, isError } = useGetHealthQuery();

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <h1 className="text-2xl font-bold text-white">Turf Rivalry</h1>
        <p className="mt-2 text-slate-400">
          Project scaffold is ready. Connect MongoDB and start the backend API
          to begin building Phase 2 (Auth, Teams & Players).
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-xs">
          <span
            className={`h-2 w-2 rounded-full ${
              isLoading
                ? "bg-amber-400"
                : isError
                  ? "bg-rose-500"
                  : "bg-emerald-400"
            }`}
          />
          <span className="text-slate-300">
            API:{" "}
            {isLoading
              ? "Checking..."
              : isError
                ? "Offline (start backend on :5000)"
                : data?.message || "Connected"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          "Teams & Players",
          "Weekly Series",
          "Live Ball-by-Ball Scoring",
          "Career Statistics",
          "Awards & Caps",
          "Gallery & Comments",
        ].map((feature) => (
          <div
            key={feature}
            className="rounded-xl border border-slate-800 bg-slate-900/40 p-4"
          >
            <h2 className="font-semibold text-slate-200">{feature}</h2>
            <p className="mt-1 text-xs text-slate-500">Module scaffolded</p>
          </div>
        ))}
      </div>
    </section>
  );
}
