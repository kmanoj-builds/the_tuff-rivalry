import { useState } from "react";
import { Plus, Users, UserCheck, UserX } from "lucide-react";
import { useSelector } from "react-redux";
import { api } from "../../services/api";

const teamsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    listTeams: builder.query({ query: () => "/teams", providesTags: ["Team"] }),
    getPlayers: builder.query({ query: () => "/players", providesTags: ["Player"] }),
    setupTeams: builder.mutation({ query: (teams) => ({ url: "/teams/setup", method: "POST", body: { teams } }), invalidatesTags: ["Team"] }),
    createPlayer: builder.mutation({ query: (body) => ({ url: "/players", method: "POST", body }), invalidatesTags: ["Player", "Team"] }),
    setPlayerStatus: builder.mutation({ query: ({ playerId, status }) => ({ url: `/players/${playerId}/status`, method: "PATCH", body: { status } }), invalidatesTags: ["Player", "Team"] }),
  }),
});

const { useListTeamsQuery, useGetPlayersQuery, useSetupTeamsMutation, useCreatePlayerMutation, useSetPlayerStatusMutation } = teamsApi;

export function TeamsPage() {
  const user = useSelector((state) => state.auth.user);
  const isAdmin = user?.role === "ADMIN" || user?.role === "admin";
  const { data: teamData, isLoading: teamsLoading } = useListTeamsQuery();
  const { data: playerData, isLoading: playersLoading } = useGetPlayersQuery();
  const [setupTeams, { isLoading: settingUp }] = useSetupTeamsMutation();
  const [createPlayer, { isLoading: creating }] = useCreatePlayerMutation();
  const [setPlayerStatus] = useSetPlayerStatusMutation();
  const [showSetup, setShowSetup] = useState(false);
  const [showPlayerForm, setShowPlayerForm] = useState(false);
  const [error, setError] = useState("");
  const [teamForm, setTeamForm] = useState([{ name: "", shortName: "", color: "" }, { name: "", shortName: "", color: "" }]);
  const [playerForm, setPlayerForm] = useState({ firstName: "", lastName: "", displayName: "", teamId: "", playingRole: "" });
  const teams = teamData?.data?.teams || [];
  const players = playerData?.data?.players || [];

  async function handleSetup(event) { event.preventDefault(); setError(""); try { await setupTeams(teamForm).unwrap(); setShowSetup(false); } catch (err) { setError(err?.data?.message || "Could not configure teams."); } }
  async function handleCreatePlayer(event) { event.preventDefault(); setError(""); try { await createPlayer({ ...playerForm, displayName: playerForm.displayName || `${playerForm.firstName} ${playerForm.lastName}` }).unwrap(); setPlayerForm({ firstName: "", lastName: "", displayName: "", teamId: "", playingRole: "" }); setShowPlayerForm(false); } catch (err) { setError(err?.data?.message || "Could not create player."); } }

  if (teamsLoading || playersLoading) return <p className="text-sm text-ink-muted">Loading teams and players...</p>;

  return <section className="space-y-6">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <div><p className="text-xs uppercase tracking-widest text-team-a-light">Community management</p><h1 className="mt-1 font-display text-3xl font-bold text-ink">Teams & Players</h1><p className="mt-2 text-sm text-ink-muted">Manage the permanent rosters for your Turf Rivalry community.</p></div>
      {isAdmin && <div className="flex gap-2">{teams.length === 0 && <button onClick={() => setShowSetup(!showSetup)} className="rounded-lg bg-team-a px-3 py-2 text-sm font-semibold text-white"><Plus className="mr-1 inline h-4 w-4" />Set up teams</button>} {teams.length > 0 && <button onClick={() => setShowPlayerForm(!showPlayerForm)} className="rounded-lg bg-team-a px-3 py-2 text-sm font-semibold text-white"><Plus className="mr-1 inline h-4 w-4" />Add player</button>}</div>}
    </div>
    {error && <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p>}
    {isAdmin && showSetup && <form onSubmit={handleSetup} className="rounded-xl border border-line bg-card p-5 space-y-4"><h2 className="font-semibold text-ink">Configure the two permanent teams</h2>{teamForm.map((team, index) => <div key={index} className="grid grid-cols-1 sm:grid-cols-3 gap-3"><input required placeholder={`Team ${index + 1} name`} value={team.name} onChange={(e) => setTeamForm(teamForm.map((item, i) => i === index ? { ...item, name: e.target.value } : item))} className="rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink" /><input required placeholder="Short name" value={team.shortName} onChange={(e) => setTeamForm(teamForm.map((item, i) => i === index ? { ...item, shortName: e.target.value.toUpperCase() } : item))} className="rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink" /><input placeholder="Color (optional)" value={team.color} onChange={(e) => setTeamForm(teamForm.map((item, i) => i === index ? { ...item, color: e.target.value } : item))} className="rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink" /></div>)}<button disabled={settingUp} className="rounded-lg bg-team-a px-4 py-2 text-sm font-semibold text-white">{settingUp ? "Saving..." : "Save teams"}</button></form>}
    {isAdmin && showPlayerForm && <form onSubmit={handleCreatePlayer} className="rounded-xl border border-line bg-card p-5 space-y-4"><h2 className="font-semibold text-ink">Add player profile</h2><div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{[["firstName", "First name"], ["lastName", "Last name"], ["displayName", "Display name (optional)"], ["playingRole", "Playing role (optional)"]].map(([key, label]) => <input key={key} placeholder={label} value={playerForm[key]} onChange={(e) => setPlayerForm({ ...playerForm, [key]: e.target.value })} className="rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink" required={key === "firstName" || key === "lastName"} />)}<select required value={playerForm.teamId} onChange={(e) => setPlayerForm({ ...playerForm, teamId: e.target.value })} className="rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink"><option value="">Select permanent team</option>{teams.map((team) => <option key={team._id} value={team._id}>{team.name}</option>)}</select></div><button disabled={creating} className="rounded-lg bg-team-a px-4 py-2 text-sm font-semibold text-white">{creating ? "Saving..." : "Create player"}</button></form>}
    {teams.length === 0 ? <div className="rounded-xl border border-dashed border-line p-8 text-center text-sm text-ink-muted">No teams configured yet. An administrator must set up the two permanent teams.</div> : <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{teams.map((team) => <article key={team._id} className="rounded-xl border border-line bg-card p-5"><div className="flex items-center gap-3"><span className="h-3 w-3 rounded-full" style={{ backgroundColor: team.color || "#6b7280" }} /><div><h2 className="font-display text-xl font-semibold text-ink">{team.name}</h2><p className="text-xs text-ink-muted">{team.shortName}</p></div><Users className="ml-auto h-5 w-5 text-ink-dim" /></div><div className="mt-5 space-y-2">{players.filter((player) => player.teamId?._id === team._id || player.teamId === team._id).map((player) => <div key={player._id} className="flex items-center justify-between rounded-lg bg-canvas px-3 py-2"><div><p className="text-sm font-medium text-ink">{player.displayName}</p><p className="text-xs text-ink-muted">{player.playingRole || "Player"}</p></div>{isAdmin && <button onClick={() => setPlayerStatus({ playerId: player._id, status: player.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" })} className="text-ink-dim hover:text-ink" title="Toggle player status">{player.status === "ACTIVE" ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}</button>}</div>)}{players.filter((player) => player.teamId?._id === team._id || player.teamId === team._id).length === 0 && <p className="text-sm text-ink-muted">No players added yet.</p>}</div></article>)}</div>}
  </section>;
}
