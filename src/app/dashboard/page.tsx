"use client";
// Dashboard — recruiting funnel from the signed-in user's real Supabase data.

import { useEffect, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import { getMyAthlete, listCrm } from "@/lib/queries";
import { CRM_STATUSES, type Athlete, type CrmEntry } from "@/lib/types";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell,
} from "recharts";

const NAVY = ["#1b2745", "#23355f", "#2c4d8d", "#3a63a8", "#5b82bf", "#8fabd6", "#bccde8"];

const PROFILE_FIELDS: (keyof Athlete)[] = [
  "full_name", "grad_year", "country", "sport", "position", "height_cm",
  "weight_kg", "gpa", "bio", "email",
];

function profileCompletion(a: Athlete | null): number {
  if (!a) return 0;
  let filled = PROFILE_FIELDS.filter((f) => {
    const v = a[f];
    return v !== null && v !== undefined && v !== "";
  }).length;
  if (a.metrics.length > 0) filled++;
  if (a.video_links.length > 0) filled++;
  const total = PROFILE_FIELDS.length + 2;
  return Math.round((filled / total) * 100);
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [crm, setCrm] = useState<CrmEntry[]>([]);
  const [athlete, setAthlete] = useState<Athlete | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [c, a] = await Promise.all([listCrm(), getMyAthlete()]);
        setCrm(c);
        setAthlete(a);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load your dashboard.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <AppShell>
        <div className="flex h-64 items-center justify-center text-sm text-[var(--ink-soft)]">
          Loading your pipeline…
        </div>
      </AppShell>
    );
  }

  if (error) {
    return (
      <AppShell>
        <div className="card p-6">
          <h1 className="font-display text-lg font-bold text-navy-950">Couldn&apos;t load data</h1>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">{error}</p>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            Check that your Supabase env vars are set and the SQL schema has been run.
          </p>
        </div>
      </AppShell>
    );
  }

  const firstName = athlete?.full_name?.split(" ")[0] ?? "there";
  const tracked = crm.length;
  const contacted = crm.filter((c) => c.status !== "not_contacted").length;
  const replied = crm.filter((c) =>
    ["coach_replied", "interested", "offer_received", "committed"].includes(c.status),
  ).length;
  const interested = crm.filter((c) => c.status === "interested").length;
  const offers = crm.filter((c) => c.status === "offer_received").length;
  const responseRate = contacted ? Math.round((replied / contacted) * 100) : 0;
  const completion = profileCompletion(athlete);

  const funnel = CRM_STATUSES.map((s) => ({
    name: s.label,
    count: crm.filter((c) => c.status === s.key).length,
  }));

  const stats = [
    { value: tracked, label: "Schools tracked" },
    { value: contacted, label: "Emails sent" },
    { value: replied, label: "Responses" },
    { value: `${responseRate}%`, label: "Response rate" },
    { value: interested, label: "Interested" },
    { value: offers, label: "Offers" },
  ];

  const isEmpty = tracked === 0;

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-950">
            Welcome back, {firstName}
          </h1>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">
            Your recruiting pipeline at a glance.
          </p>
        </div>
        {athlete?.slug && (
          <Link href={`/player/${athlete.slug}`} className="btn-secondary">
            View public profile →
          </Link>
        )}
      </div>

      {/* Profile completion */}
      <div className="card mt-6 flex items-center gap-4 p-4">
        <div className="flex-1">
          <div className="flex justify-between text-sm">
            <span className="font-medium text-navy-900">Profile completion</span>
            <span className="font-mono text-navy-800">{completion}%</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-navy-100">
            <div className="h-2 rounded-full bg-navy-700" style={{ width: `${completion}%` }} />
          </div>
        </div>
        <Link href="/profile" className="btn-secondary">Edit profile</Link>
      </div>

      {/* Scoreboard stat strip */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => (
          <div key={s.label} className="stat-block">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {isEmpty ? (
        <div className="card mt-6 p-8 text-center">
          <h2 className="font-display text-lg font-semibold text-navy-950">No schools tracked yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--ink-soft)]">
            Add your first target school in the CRM to start tracking coach conversations,
            then watch your pipeline fill in here.
          </p>
          <Link href="/crm" className="btn-primary mt-4 inline-flex">Go to CRM</Link>
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-4 lg:grid-cols-5">
            <div className="card p-5 lg:col-span-3">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-navy-900">
                Pipeline by stage
              </h2>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={funnel} margin={{ left: -20 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} angle={-20} dy={10} height={50} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {funnel.map((_, i) => <Cell key={i} fill={NAVY[i % NAVY.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card p-5 lg:col-span-2">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-navy-900">
                Response rate
              </h2>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: "Replied", value: replied },
                        { name: "No reply yet", value: Math.max(contacted - replied, 0) },
                      ]}
                      innerRadius={60} outerRadius={90} dataKey="value" paddingAngle={2}
                    >
                      <Cell fill="#23355f" />
                      <Cell fill="#dbe5f3" />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p className="text-center font-mono text-2xl font-semibold text-navy-900">
                {responseRate}%
              </p>
            </div>
          </div>

          <div className="card mt-4 p-5">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-navy-900">
              Recently updated
            </h2>
            <ul className="mt-3 divide-y divide-[var(--line)]">
              {crm.slice(0, 6).map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span className="font-medium text-navy-950">{c.school_name}</span>
                  <span className="text-[var(--ink-soft)]">{c.coach_name ?? "—"}</span>
                  <span className="font-mono text-xs text-navy-700">
                    {CRM_STATUSES.find((s) => s.key === c.status)?.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </AppShell>
  );
}
