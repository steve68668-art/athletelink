"use client";
// Recruiting Profile Builder — loads from and saves to Supabase.

import { useEffect, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import { getCurrentUser, getMyAthlete, upsertMyAthlete } from "@/lib/queries";
import { slugify } from "@/lib/utils";
import type { Athlete } from "@/lib/types";

function blankAthlete(name: string, email: string): Athlete {
  return {
    id: "",
    slug: slugify(name || email.split("@")[0] || "athlete"),
    full_name: name,
    grad_year: null, country: null, sport: null, position: null,
    height_cm: null, weight_kg: null, gpa: null, sat: null, act: null, det: null,
    bio: null, metrics: [], awards: [], academic_honors: [],
    email: email || null, phone: null, video_links: [], social_links: [],
    is_public: false,
  };
}

export default function ProfilePage() {
  const [a, setA] = useState<Athlete | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const existing = await getMyAthlete();
        if (existing) {
          setA(existing);
        } else {
          const user = await getCurrentUser();
          const name = (user?.user_metadata?.full_name as string) ?? "";
          setA(blankAthlete(name, user?.email ?? ""));
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load profile.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const set = (patch: Partial<Athlete>) =>
    setA((prev) => (prev ? { ...prev, ...patch } : prev));

  async function save() {
    if (!a) return;
    setError(null);
    if (!a.full_name.trim()) {
      setError("Full name is required.");
      return;
    }
    const next = { ...a, slug: a.slug.trim() ? slugify(a.slug) : slugify(a.full_name) };
    setSaving(true);
    try {
      await upsertMyAthlete(next);
      setA(next);
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } catch (e) {
      // The most common failure is a duplicate slug (unique constraint).
      const msg = e instanceof Error ? e.message : "Save failed.";
      setError(msg.includes("duplicate") ? "That public URL is taken — try another slug." : msg);
    } finally {
      setSaving(false);
    }
  }

  if (loading || !a) {
    return (
      <AppShell>
        <div className="flex h-64 items-center justify-center text-sm text-[var(--ink-soft)]">
          {error ?? "Loading your profile…"}
        </div>
      </AppShell>
    );
  }

  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/^https?:\/\//, "") ?? "athletelink.com";

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-950">My Profile</h1>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            Public URL: <span className="font-mono text-navy-800">{base}/player/{a.slug}</span>
          </p>
        </div>
        <div className="flex gap-2">
          <Link href={`/player/${a.slug}`} className="btn-secondary">Preview</Link>
          <button className="btn-primary" onClick={save} disabled={saving}>
            {saving ? "Saving…" : saved ? "Saved!" : "Save changes"}
          </button>
        </div>
      </div>

      {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Section title="Basics">
          <Grid>
            <Input label="Full name" value={a.full_name} onChange={(v) => set({ full_name: v })} />
            <Input label="Public URL slug" value={a.slug} onChange={(v) => set({ slug: v })} />
            <Input label="Graduation year" type="number" value={a.grad_year ?? ""} onChange={(v) => set({ grad_year: +v || null })} />
            <Input label="Country" value={a.country ?? ""} onChange={(v) => set({ country: v })} />
            <Input label="Sport" value={a.sport ?? ""} onChange={(v) => set({ sport: v })} />
            <Input label="Position" value={a.position ?? ""} onChange={(v) => set({ position: v })} />
            <Input label="Height (cm)" type="number" value={a.height_cm ?? ""} onChange={(v) => set({ height_cm: +v || null })} />
            <Input label="Weight (kg)" type="number" value={a.weight_kg ?? ""} onChange={(v) => set({ weight_kg: +v || null })} />
          </Grid>
          <div className="mt-3">
            <label className="label">Short bio</label>
            <textarea className="input min-h-24" value={a.bio ?? ""} onChange={(e) => set({ bio: e.target.value })} />
          </div>
        </Section>

        <Section title="Academics">
          <Grid>
            <Input label="GPA" type="number" value={a.gpa ?? ""} onChange={(v) => set({ gpa: +v || null })} />
            <Input label="SAT" type="number" value={a.sat ?? ""} onChange={(v) => set({ sat: +v || null })} />
            <Input label="ACT" type="number" value={a.act ?? ""} onChange={(v) => set({ act: +v || null })} />
            <Input label="DET (Duolingo)" type="number" value={a.det ?? ""} onChange={(v) => set({ det: +v || null })} />
          </Grid>
          <ListEditor label="Academic honors (one per line)" items={a.academic_honors}
            onChange={(items) => set({ academic_honors: items })} />
          <ListEditor label="Awards (one per line)" items={a.awards}
            onChange={(items) => set({ awards: items })} />
        </Section>

        <Section title="Athletic metrics">
          {a.metrics.map((m, i) => (
            <div key={i} className="mt-2 flex gap-2">
              <input className="input" placeholder="Exit Velo" value={m.label}
                onChange={(e) => {
                  const metrics = [...a.metrics];
                  metrics[i] = { ...m, label: e.target.value };
                  set({ metrics });
                }} />
              <input className="input" placeholder="92 mph" value={m.value}
                onChange={(e) => {
                  const metrics = [...a.metrics];
                  metrics[i] = { ...m, value: e.target.value };
                  set({ metrics });
                }} />
              <button className="btn-secondary" aria-label="Remove metric"
                onClick={() => set({ metrics: a.metrics.filter((_, j) => j !== i) })}>
                ✕
              </button>
            </div>
          ))}
          <button className="btn-secondary mt-3"
            onClick={() => set({ metrics: [...a.metrics, { label: "", value: "" }] })}>
            + Add metric
          </button>
        </Section>

        <Section title="Contact, video & social">
          <Grid>
            <Input label="Email" value={a.email ?? ""} onChange={(v) => set({ email: v })} />
            <Input label="Phone" value={a.phone ?? ""} onChange={(v) => set({ phone: v })} />
          </Grid>
          <ListEditor label="Highlight video URLs (one per line)"
            items={a.video_links.map((l) => l.url)}
            onChange={(items) => set({ video_links: items.map((url) => ({ url })) })} />
          <ListEditor label="Social links (one per line)"
            items={a.social_links.map((l) => l.url)}
            onChange={(items) => set({ social_links: items.map((url) => ({ url })) })} />
          <label className="mt-4 flex items-center gap-2 text-sm text-navy-900">
            <input type="checkbox" className="accent-navy-800" checked={a.is_public}
              onChange={(e) => set({ is_public: e.target.checked })} />
            Profile is public (coaches can open the link)
          </label>
        </Section>
      </div>
    </AppShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card p-5">
      <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-navy-900">{title}</h2>
      <div className="mt-3">{children}</div>
    </div>
  );
}
function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-3 sm:grid-cols-2">{children}</div>;
}
function Input({ label, value, onChange, type = "text" }: {
  label: string; value: string | number; onChange: (v: string) => void; type?: string;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <input className="input" type={type} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
function ListEditor({ label, items, onChange }: {
  label: string; items: string[]; onChange: (items: string[]) => void;
}) {
  return (
    <div className="mt-3">
      <label className="label">{label}</label>
      <textarea className="input min-h-20" value={items.join("\n")}
        onChange={(e) => onChange(e.target.value.split("\n").filter(Boolean))} />
    </div>
  );
}
