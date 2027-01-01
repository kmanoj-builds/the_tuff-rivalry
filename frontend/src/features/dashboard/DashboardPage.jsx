import { useState } from "react";
import { Copy, Check, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { useSelector } from "react-redux";
import { useGetHealthQuery } from "../../services/api";
import {
  useCreateInvitationMutation,
  useListInvitationsQuery,
  useRevokeInvitationMutation,
} from "../auth/authApi";

export function DashboardPage() {
  const { data, isLoading, isError } = useGetHealthQuery();
  const user = useSelector((state) => state.auth.user);
  const isAdmin = user?.role === "ADMIN" || user?.role === "admin";
  const { data: invitationData, isLoading: invitationsLoading } =
    useListInvitationsQuery(undefined, { skip: !isAdmin });
  const [createInvitation, { isLoading: creating }] = useCreateInvitationMutation();
  const [revokeInvitation] = useRevokeInvitationMutation();
  const [type, setType] = useState("SINGLE_USE");
  const [expiresInDays, setExpiresInDays] = useState("30");
  const [maxUses, setMaxUses] = useState("5");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState("");
  const invitations = invitationData?.data?.invitations || [];

  async function handleCreate(event) {
    event.preventDefault();
    setError("");
    try {
      await createInvitation({
        type,
        maxUses: type === "REUSABLE" ? Number(maxUses) || null : 1,
        expiresInDays: Number(expiresInDays) || null,
        note: note.trim(),
      }).unwrap();
      setNote("");
    } catch (err) {
      setError(err?.data?.message || "Could not create invitation.");
    }
  }

  async function copyCode(invitation) {
    await navigator.clipboard.writeText(invitation.code);
    setCopiedId(invitation.invitationId);
    window.setTimeout(() => setCopiedId(""), 1600);
  }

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

      {isAdmin && (
        <section className="rounded-xl border border-line bg-card p-5 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-team-a-light" />
                <h2 className="text-lg font-semibold text-ink">Member Invitations</h2>
              </div>
              <p className="mt-1 text-sm text-ink-muted">Create codes for your friends to join the private community.</p>
            </div>
          </div>

          <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <label className="text-xs text-ink-muted">Type
              <select value={type} onChange={(e) => setType(e.target.value)} className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink">
                <option value="SINGLE_USE">Single use</option>
                <option value="REUSABLE">Reusable</option>
              </select>
            </label>
            <label className="text-xs text-ink-muted">Max uses
              <input type="number" min="1" value={maxUses} disabled={type === "SINGLE_USE"} onChange={(e) => setMaxUses(e.target.value)} className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink disabled:opacity-50" />
            </label>
            <label className="text-xs text-ink-muted">Expires in days
              <input type="number" min="1" max="365" value={expiresInDays} onChange={(e) => setExpiresInDays(e.target.value)} className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink" />
            </label>
            <label className="text-xs text-ink-muted">Note
              <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Weekend players" className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-dim" />
            </label>
            <button type="submit" disabled={creating} className="inline-flex items-center justify-center gap-2 rounded-lg bg-team-a px-3 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50">
              <Plus className="h-4 w-4" /> {creating ? "Creating..." : "Create code"}
            </button>
          </form>
          {error && <p className="text-sm text-rose-400">{error}</p>}

          <div className="space-y-2">
            {invitationsLoading ? <p className="text-sm text-ink-muted">Loading invitations...</p> : invitations.length === 0 ? <p className="text-sm text-ink-muted">No invitation codes yet.</p> : invitations.map((invitation) => (
              <div key={invitation.invitationId} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-line bg-canvas px-3 py-3">
                <div>
                  <p className="font-mono text-sm font-semibold text-ink">{invitation.code}</p>
                  <p className="mt-1 text-xs text-ink-muted">{invitation.type === "SINGLE_USE" ? "Single use" : `${invitation.usedCount}/${invitation.maxUses ?? "∞"} used`} · {invitation.isActive ? "Active" : "Revoked"}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => copyCode(invitation)} className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-xs text-ink-muted hover:text-ink">
                    {copiedId === invitation.invitationId ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copiedId === invitation.invitationId ? "Copied" : "Copy"}
                  </button>
                  {invitation.isActive && <button type="button" onClick={() => revokeInvitation(invitation.invitationId)} className="inline-flex items-center gap-1.5 rounded-md border border-rose-500/30 px-2.5 py-1.5 text-xs text-rose-400 hover:bg-rose-500/10"><Trash2 className="h-3.5 w-3.5" /> Revoke</button>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
