"use client";
// AI Coach Email Generator — calls /api/generate-email with the user's real
// profile, then saves the draft to Supabase. Falls back to built-in templates
// when ANTHROPIC_API_KEY is not set.

import { useEffect, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import { getMyAthlete, saveGeneratedEmail } from "@/lib/queries";
import type { Athlete, EmailKind } from "@/lib/types";
import clsx from "clsx";

const KINDS: { key: EmailKind; label: string; hint: string }[] = [
  { key: "intro", label: "Intro email", hint: "First contact with a coach" },
  { key: "follow_up", label: "Follow-up", hint: "No reply after 1–2 weeks" },
  { key: "camp_inquiry", label: "Camp inquiry", hint: "Ask about camps / ID clinics" },
];

export default function EmailsPage() {
  const [athlete, setAthlete] = useState<Athlete | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [kind, setKind] = useState<EmailKind>("intro");
  const [schoolName, setSchoolName] = useState("");
  const [coachName, setCoachName] = useState("");
  const [extra, setExtra] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ subject: string; body: string; source?: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setAthlete(await getMyAthlete());
      } catch {
        // non-fatal; user can still generate with whatever profile loads
      } finally {
        setLoadingProfile(false);
      }
    })();
  }, []);

  async function generate() {
    if (!schoolName || !coachName) return;
    setLoading(true);
    setResult(null);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch("/api/generate-email", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind,
          athlete: athlete ?? { full_name: "Student-Athlete" },
          schoolName,
          coachName,
          extraContext: extra || undefined,
        }),
      });
      if (!res.ok) throw new Error("Generation failed.");
      const data = await res.json();
      setResult(data);
      // Persist the draft (best-effort; don't block the UI on it).
      try {
        await saveGeneratedEmail({ kind, subject: data.subject, body: data.body });
        setSaved(true);
      } catch {
        /* not signed in or RLS — ignore for the draft preview */
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function copy() {
    if (!result) return;
    await navigator.clipboard.writeText(`Subject: ${result.subject}\n\n${result.body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const noProfile = !loadingProfile && !athlete;

  return (
    <AppShell>
      <h1 className="font-display text-2xl font-bold text-navy-950">Email Generator</h1>
      <p className="mt-1 text-sm text-[var(--ink-soft)]">
        Professional, concise, coach-friendly emails written from your profile.
      </p>

      {noProfile && (
        <div className="card mt-4 flex items-center justify-between gap-3 p-4">
          <p className="text-sm text-[var(--ink-soft)]">
            Tip: complete your profile first so emails include your real stats and links.
          </p>
          <Link href="/profile" className="btn-secondary">Edit profile</Link>
        </div>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="card space-y-4 p-5">
          <div>
            <span className="label">Email type</span>
            <div className="grid gap-2 sm:grid-cols-3">
              {KINDS.map((k) => (
                <button key={k.key} onClick={() => setKind(k.key)}
                  className={clsx(
                    "rounded-lg border p-3 text-left",
                    kind === k.key
                      ? "border-navy-800 bg-navy-800 text-white"
                      : "border-[var(--line)] bg-white",
                  )}>
                  <p className="text-sm font-semibold">{k.label}</p>
                  <p className={clsx("mt-0.5 text-xs", kind === k.key ? "text-navy-200" : "text-[var(--ink-soft)]")}>
                    {k.hint}
                  </p>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label" htmlFor="school">School name</label>
            <input id="school" className="input" placeholder="University of Tampa"
              value={schoolName} onChange={(e) => setSchoolName(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="coach">Coach name</label>
            <input id="coach" className="input" placeholder="Coach Bell"
              value={coachName} onChange={(e) => setCoachName(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="extra">Extra context (optional)</label>
            <input id="extra" className="input" placeholder="Visiting Florida in July"
              value={extra} onChange={(e) => setExtra(e.target.value)} />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="btn-primary w-full" onClick={generate} disabled={loading || !schoolName || !coachName}>
            {loading ? "Writing…" : "Generate email"}
          </button>
        </div>

        <div className="card p-5">
          {result ? (
            <>
              <div className="flex items-center justify-between">
                <span className="label !mb-0">
                  Draft {result.source === "ai" ? "· AI" : "· template"}{saved ? " · saved" : ""}
                </span>
                <button className="btn-secondary" onClick={copy}>
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
              <p className="mt-3 text-sm font-semibold text-navy-950">{result.subject}</p>
              <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-navy-900">
                {result.body}
              </pre>
            </>
          ) : (
            <div className="flex h-full min-h-48 items-center justify-center text-sm text-slate-400">
              Your draft will appear here.
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
