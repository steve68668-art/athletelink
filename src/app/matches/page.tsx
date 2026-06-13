"use client";
// College Match Engine UI
import { useMemo, useState } from "react";
import AppShell from "@/components/AppShell";
import { SCHOOLS } from "@/data/schools";
import { runMatch, actToSat, type MatchFilters, type MatchInput } from "@/lib/matching";
import type { Division, MatchCategory, SchoolMatch } from "@/lib/types";
import clsx from "clsx";

const DIVISIONS: Division[] = ["D1", "D2", "D3", "NAIA"];
const CAT_STYLE: Record<MatchCategory, string> = {
  reach: "bg-red-50 text-red-700 border-red-200",
  target: "bg-amber-50 text-amber-700 border-amber-200",
  safety: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function MatchesPage() {
  const [input, setInput] = useState<MatchInput>({
    gpa: 3.8, sat: 1450, athleticRating: 6, sport: "Baseball", position: "OF",
  });
  const [act, setAct] = useState<number | "">("");
  const [det, setDet] = useState<number | "">("");
  const [filters, setFilters] = useState<MatchFilters>({ divisions: [] });
  const [tab, setTab] = useState<MatchCategory | "all">("all");

  // SAT drives academic fit; if SAT is blank but ACT is given, convert it.
  const effectiveInput = useMemo<MatchInput>(
    () => ({
      ...input,
      sat: input.sat || (act ? actToSat(+act) : undefined),
      det: det ? +det : undefined,
    }),
    [input, act, det],
  );

  const results = useMemo(() => runMatch(effectiveInput, SCHOOLS, filters), [effectiveInput, filters]);
  const shown = tab === "all" ? results : results.filter((r) => r.category === tab);
  const counts = {
    reach: results.filter((r) => r.category === "reach").length,
    target: results.filter((r) => r.category === "target").length,
    safety: results.filter((r) => r.category === "safety").length,
  };

  return (
    <AppShell>
      <h1 className="font-display text-2xl font-bold text-navy-950">College Match</h1>
      <p className="mt-1 text-sm text-[var(--ink-soft)]">
        110 schools across NCAA D1 / D2 / D3 and NAIA, sorted into Reach, Target, and Safety.
      </p>

      {/* Inputs */}
      <div className="card mt-6 grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-5">
        <Field label="GPA">
          <input className="input" type="number" step="0.01" min="0" max="4.3"
            value={input.gpa}
            onChange={(e) => setInput({ ...input, gpa: +e.target.value })} />
        </Field>
        <Field label="SAT">
          <input className="input" type="number" step="10" min="400" max="1600"
            value={input.sat ?? ""}
            onChange={(e) => setInput({ ...input, sat: +e.target.value || undefined })} />
        </Field>
        <Field label="ACT (optional)">
          <input className="input" type="number" step="1" min="1" max="36"
            value={act}
            onChange={(e) => setAct(e.target.value ? +e.target.value : "")} />
        </Field>
        <Field label="DET (optional)">
          <input className="input" type="number" step="5" min="10" max="160"
            value={det}
            onChange={(e) => setDet(e.target.value ? +e.target.value : "")} />
        </Field>
        <Field label="Sport">
          <input className="input" value={input.sport ?? ""}
            onChange={(e) => setInput({ ...input, sport: e.target.value })} />
        </Field>
        <Field label="Position">
          <input className="input" value={input.position ?? ""}
            onChange={(e) => setInput({ ...input, position: e.target.value })} />
        </Field>
        <Field label={`Athletic level — ${input.athleticRating}/10`}>
          <input className="w-full accent-navy-800" type="range" min="1" max="10"
            value={input.athleticRating}
            onChange={(e) => setInput({ ...input, athleticRating: +e.target.value })} />
        </Field>
      </div>

      {/* Filters */}
      <div className="card mt-3 flex flex-wrap items-end gap-4 p-5">
        <Field label="Division">
          <div className="flex gap-1.5">
            {DIVISIONS.map((d) => {
              const on = filters.divisions?.includes(d);
              return (
                <button key={d}
                  onClick={() =>
                    setFilters((f) => ({
                      ...f,
                      divisions: on
                        ? f.divisions!.filter((x) => x !== d)
                        : [...(f.divisions ?? []), d],
                    }))
                  }
                  className={clsx(
                    "rounded-full border px-3 py-1 text-xs font-semibold",
                    on ? "border-navy-800 bg-navy-800 text-white"
                       : "border-[var(--line)] bg-white text-navy-800",
                  )}>
                  {d}
                </button>
              );
            })}
          </div>
        </Field>
        <Field label="State">
          <input className="input w-24" placeholder="CA" maxLength={2}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                states: e.target.value ? [e.target.value.toUpperCase()] : [],
              }))
            } />
        </Field>
        <Field label="Major">
          <input className="input w-44" placeholder="Business"
            onChange={(e) => setFilters((f) => ({ ...f, major: e.target.value || undefined }))} />
        </Field>
        <Field label="Max tuition (USD/yr)">
          <input className="input w-36" type="number" step="5000" placeholder="50000"
            onChange={(e) =>
              setFilters((f) => ({ ...f, maxTuition: +e.target.value || undefined }))
            } />
        </Field>
      </div>

      {/* Category tabs */}
      <div className="mt-5 flex gap-2">
        {(["all", "reach", "target", "safety"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={clsx(
              "rounded-lg px-3 py-1.5 text-sm font-medium capitalize",
              tab === t ? "bg-navy-800 text-white" : "bg-white text-navy-800 border border-[var(--line)]",
            )}>
            {t === "all" ? `All (${results.length})` : `${t} (${counts[t]})`}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {shown.slice(0, 60).map((m) => <MatchCard key={m.school.id} m={m} />)}
        {shown.length === 0 && (
          <p className="text-sm text-[var(--ink-soft)]">
            No schools match these filters. Try widening the division or tuition range.
          </p>
        )}
      </div>
    </AppShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <span className="label">{label}</span>
      {children}
    </div>
  );
}

function MatchCard({ m }: { m: SchoolMatch }) {
  const s = m.school;
  return (
    <div className="card p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display font-semibold text-navy-950">{s.name}</h3>
          <p className="mt-0.5 text-xs text-[var(--ink-soft)]">
            {s.division} · {s.city}, {s.state} · {s.acceptanceRate}% acceptance ·
            ${(s.tuitionIntl / 1000).toFixed(0)}k/yr
          </p>
        </div>
        <span className={clsx("rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase", CAT_STYLE[m.category])}>
          {m.category}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <FitBar label="Academic fit" value={m.academicFit} />
        <FitBar label="Athletic fit" value={m.athleticFit} />
      </div>
    </div>
  );
}

function FitBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between text-[11px] font-medium text-[var(--ink-soft)]">
        <span>{label}</span>
        <span className="font-mono text-navy-800">{value}</span>
      </div>
      <div className="mt-1 h-1.5 rounded-full bg-navy-100">
        <div className="h-1.5 rounded-full bg-navy-700" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
