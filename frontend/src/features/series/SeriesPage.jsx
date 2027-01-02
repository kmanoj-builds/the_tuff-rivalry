import { useState } from "react";
import { CalendarDays, Plus, Trophy } from "lucide-react";
import { useSelector } from "react-redux";
import { api } from "../../services/api";

const seriesApi = api.injectEndpoints({ endpoints: (builder) => ({
  listSeries: builder.query({ query: () => "/series", providesTags: ["Series"] }),
  listTeams: builder.query({ query: () => "/teams", providesTags: ["Team"] }),
  listPlayers: builder.query({ query: () => "/players", providesTags: ["Player"] }),
  createSeries: builder.mutation({ query: (body) => ({ url: "/series", method: "POST", body }), invalidatesTags: ["Series"] }),
}) });
const { useListSeriesQuery, useListTeamsQuery, useListPlayersQuery, useCreateSeriesMutation } = seriesApi;

export function SeriesPage() {
  const user = useSelector((state) => state.auth.user);
  const isAdmin = user?.role === "ADMIN" || user?.role === "admin";
  const { data: seriesData, isLoading } = useListSeriesQuery();
  const { data: teamData } = useListTeamsQuery();
  const { data: playerData } = useListPlayersQuery();
  const [createSeries, { isLoading: creating }] = useCreateSeriesMutation();
  const [open, setOpen] = useState(false); const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", seriesDate: "", plannedMatchCount: 3, teamAPlayerIds: [], teamBPlayerIds: [] });
  const teams = teamData?.data?.teams || []; const players = playerData?.data?.players || []; const series = seriesData?.data?.series || [];
  const toggle = (key, id) => setForm({ ...form, [key]: form[key].includes(id) ? form[key].filter((value) => value !== id) : [...form[key], id] });
  async function submit(e) { e.preventDefault(); setError(""); try { await createSeries({ ...form, plannedMatchCount: Number(form.plannedMatchCount) }).unwrap(); setOpen(false); setForm({ name: "", seriesDate: "", plannedMatchCount: 3, teamAPlayerIds: [], teamBPlayerIds: [] }); } catch (err) { setError(err?.data?.message || "Could not create series."); } }
  if (isLoading) return <p className="text-sm text-ink-muted">Loading series...</p>;
  return <section className="space-y-6"><div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"><div><p className="text-xs uppercase tracking-widest text-team-a-light">Weekly sessions</p><h1 className="mt-1 font-display text-3xl font-bold text-ink">Series</h1><p className="mt-2 text-sm text-ink-muted">Organize a weekly cricket session and its matches.</p></div>{isAdmin && <button onClick={() => setOpen(!open)} className="rounded-lg bg-team-a px-3 py-2 text-sm font-semibold text-white"><Plus className="mr-1 inline h-4 w-4" />New series</button>}</div>
  {open && <form onSubmit={submit} className="rounded-xl border border-line bg-card p-5 space-y-4"><h2 className="font-semibold text-ink">Create weekly series</h2>{error && <p className="text-sm text-rose-400">{error}</p>}<div className="grid grid-cols-1 sm:grid-cols-3 gap-3"><input required placeholder="Series name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink" /><input required type="date" value={form.seriesDate} onChange={(e) => setForm({ ...form, seriesDate: e.target.value })} className="rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink" /><input required type="number" min="1" max="20" value={form.plannedMatchCount} onChange={(e) => setForm({ ...form, plannedMatchCount: e.target.value })} className="rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink" /></div><div className="grid grid-cols-1 md:grid-cols-2 gap-4">{teams.slice(0, 2).map((team, index) => { const key = index === 0 ? "teamAPlayerIds" : "teamBPlayerIds"; return <div key={team._id} className="rounded-lg border border-line p-3"><h3 className="mb-2 text-sm font-semibold text-ink">{team.name}</h3>{players.filter((p) => (p.teamId?._id || p.teamId) === team._id).map((player) => <label key={player._id} className="flex items-center gap-2 py-1 text-sm text-ink-muted"><input type="checkbox" checked={form[key].includes(player._id)} onChange={() => toggle(key, player._id)} />{player.displayName}</label>)}</div>; })}</div><button disabled={creating} className="rounded-lg bg-team-a px-4 py-2 text-sm font-semibold text-white">{creating ? "Creating..." : "Create series"}</button></form>}
  {series.length === 0 ? <div className="rounded-xl border border-dashed border-line p-8 text-center text-sm text-ink-muted">No series created yet.</div> : <div className="space-y-3">{series.map((item) => <article key={item._id} className="rounded-xl border border-line bg-card p-5"><div className="flex items-start justify-between gap-3"><div><h2 className="font-display text-xl font-semibold text-ink">{item.name}</h2><p className="mt-1 flex items-center gap-2 text-sm text-ink-muted"><CalendarDays className="h-4 w-4" />{new Date(item.seriesDate).toLocaleDateString()}</p></div><span className="rounded-full bg-team-a/10 px-2.5 py-1 text-xs font-semibold text-team-a-light">{item.status}</span></div><div className="mt-4 flex flex-wrap gap-4 text-sm text-ink-muted"><span className="inline-flex items-center gap-1.5"><Trophy className="h-4 w-4" />{item.plannedMatchCount} matches</span><span>{item.participants?.length || 0} participants</span></div></article>)}</div>}</section>;
}
