"use client";
// Recruiting CRM — Kanban board backed by Supabase.
// Drag to move stages, add/edit/delete schools; every change persists.

import { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";
import {
  listCrm, addCrmEntry, moveCrmEntry, updateCrmEntry, deleteCrmEntry,
} from "@/lib/queries";
import { CRM_STATUSES, type CrmEntry, type CrmStatus } from "@/lib/types";

const EMPTY_DRAFT = { school_name: "", coach_name: "", coach_email: "" };

export default function CrmPage() {
  const [entries, setEntries] = useState<CrmEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [editing, setEditing] = useState<CrmEntry | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setEntries(await listCrm());
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load CRM.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function moveTo(status: CrmStatus) {
    if (!dragId) return;
    const id = dragId;
    setDragId(null);
    const prev = entries;
    setEntries((cur) => cur.map((e) => (e.id === id ? { ...e, status } : e)));
    try {
      await moveCrmEntry(id, status);
    } catch {
      setEntries(prev); // revert on failure
      setError("Couldn't save that move. Try again.");
    }
  }

  async function addEntry() {
    if (!draft.school_name.trim()) return;
    try {
      const created = await addCrmEntry({
        school_name: draft.school_name.trim(),
        coach_name: draft.coach_name.trim() || null,
        coach_email: draft.coach_email.trim() || null,
      });
      setEntries((cur) => [...cur, created]);
      setDraft(EMPTY_DRAFT);
      setAdding(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn't add school.");
    }
  }

  async function saveEdit() {
    if (!editing) return;
    const e = editing;
    try {
      await updateCrmEntry(e.id, e);
      setEntries((cur) => cur.map((x) => (x.id === e.id ? e : x)));
      setEditing(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save changes.");
    }
  }

  async function remove(id: string) {
    const prev = entries;
    setEntries((cur) => cur.filter((e) => e.id !== id));
    setEditing(null);
    try {
      await deleteCrmEntry(id);
    } catch {
      setEntries(prev);
      setError("Couldn't delete that entry.");
    }
  }

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-950">Recruiting CRM</h1>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            Drag cards between stages as conversations move forward.
          </p>
        </div>
        <button className="btn-primary" onClick={() => setAdding(true)}>+ Add school</button>
      </div>

      {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      {adding && (
        <div className="card mt-4 flex flex-wrap items-end gap-3 p-4">
          <div className="min-w-48 flex-1">
            <label className="label">College name</label>
            <input className="input" value={draft.school_name}
              onChange={(e) => setDraft({ ...draft, school_name: e.target.value })} />
          </div>
          <div className="min-w-40 flex-1">
            <label className="label">Coach name</label>
            <input className="input" value={draft.coach_name}
              onChange={(e) => setDraft({ ...draft, coach_name: e.target.value })} />
          </div>
          <div className="min-w-48 flex-1">
            <label className="label">Coach email</label>
            <input className="input" value={draft.coach_email}
              onChange={(e) => setDraft({ ...draft, coach_email: e.target.value })} />
          </div>
          <button className="btn-primary" onClick={addEntry}>Save</button>
          <button className="btn-secondary" onClick={() => { setAdding(false); setDraft(EMPTY_DRAFT); }}>Cancel</button>
        </div>
      )}

      {loading ? (
        <div className="flex h-64 items-center justify-center text-sm text-[var(--ink-soft)]">
          Loading your board…
        </div>
      ) : (
        <div className="mt-6 flex gap-3 overflow-x-auto pb-4">
          {CRM_STATUSES.map((col) => {
            const cards = entries.filter((e) => e.status === col.key);
            return (
              <div key={col.key}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => moveTo(col.key)}
                className="w-64 shrink-0 rounded-xl border border-[var(--line)] bg-navy-50/50 p-3">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-xs font-bold uppercase tracking-wide text-navy-800">
                    {col.label}
                  </h2>
                  <span className="font-mono text-xs text-navy-500">{cards.length}</span>
                </div>
                <div className="mt-3 space-y-2">
                  {cards.map((c) => (
                    <div key={c.id} draggable
                      onDragStart={() => setDragId(c.id)}
                      className="card cursor-grab p-3 active:cursor-grabbing">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-navy-950">{c.school_name}</p>
                        <button onClick={() => setEditing(c)}
                          className="text-xs text-navy-500 hover:text-navy-800">Edit</button>
                      </div>
                      {c.coach_name && (
                        <p className="mt-0.5 text-xs text-[var(--ink-soft)]">{c.coach_name}</p>
                      )}
                      <div className="mt-2 space-y-0.5 font-mono text-[11px] text-navy-600">
                        {c.email_sent_at && <p>Sent {c.email_sent_at}</p>}
                        {c.follow_up_at && <p>Follow up {c.follow_up_at}</p>}
                      </div>
                      {c.notes && <p className="mt-1.5 text-xs text-[var(--ink-soft)]">{c.notes}</p>}
                    </div>
                  ))}
                  {cards.length === 0 && (
                    <p className="px-1 py-3 text-center text-xs text-slate-400">Drop cards here</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
          onClick={() => setEditing(null)}>
          <div className="card w-full max-w-md p-5" onClick={(e) => e.stopPropagation()}>
            <h2 className="font-display text-lg font-bold text-navy-950">Edit school</h2>
            <div className="mt-4 space-y-3">
              <Edit label="College name" value={editing.school_name}
                onChange={(v) => setEditing({ ...editing, school_name: v })} />
              <Edit label="Coach name" value={editing.coach_name ?? ""}
                onChange={(v) => setEditing({ ...editing, coach_name: v || null })} />
              <Edit label="Coach email" value={editing.coach_email ?? ""}
                onChange={(v) => setEditing({ ...editing, coach_email: v || null })} />
              <div>
                <label className="label">Status</label>
                <select className="input" value={editing.status}
                  onChange={(e) => setEditing({ ...editing, status: e.target.value as CrmStatus })}>
                  {CRM_STATUSES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Edit label="Email sent" type="date" value={editing.email_sent_at ?? ""}
                  onChange={(v) => setEditing({ ...editing, email_sent_at: v || null })} />
                <Edit label="Follow-up" type="date" value={editing.follow_up_at ?? ""}
                  onChange={(v) => setEditing({ ...editing, follow_up_at: v || null })} />
              </div>
              <div>
                <label className="label">Notes</label>
                <textarea className="input min-h-20" value={editing.notes ?? ""}
                  onChange={(e) => setEditing({ ...editing, notes: e.target.value || null })} />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <button className="text-sm font-medium text-red-600 hover:underline"
                onClick={() => remove(editing.id)}>Delete</button>
              <div className="flex gap-2">
                <button className="btn-secondary" onClick={() => setEditing(null)}>Cancel</button>
                <button className="btn-primary" onClick={saveEdit}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}

function Edit({ label, value, onChange, type = "text" }: {
  label: string; value: string; onChange: (v: string) => void; type?: string;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <input className="input" type={type} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
