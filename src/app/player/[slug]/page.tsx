// Public recruiting profile — athletelink.com/player/[slug]
// Server component: fetches the published profile from Supabase and 404s when
// it's missing or private. Works while logged out (public-read RLS policy).
// "Download PDF resume" uses the browser print dialog (zero extra deps).

import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PrintButton from "@/components/PrintButton";
import type { Athlete } from "@/lib/types";

export const dynamic = "force-dynamic";

async function getPublicAthlete(slug: string): Promise<Athlete | null> {
  const supabase = createClient();
  const { data } = await supabase
    .from("athletes")
    .select("*")
    .eq("slug", slug)
    .eq("is_public", true)
    .maybeSingle();
  if (!data) return null;
  const row = data as Record<string, unknown>;
  return {
    ...(row as unknown as Athlete),
    metrics: (row.metrics as Athlete["metrics"]) ?? [],
    awards: (row.awards as string[]) ?? [],
    academic_honors: (row.academic_honors as string[]) ?? [],
    video_links: (row.video_links as Athlete["video_links"]) ?? [],
    social_links: (row.social_links as Athlete["social_links"]) ?? [],
  };
}

export default async function PlayerPage({ params }: { params: { slug: string } }) {
  const a = await getPublicAthlete(params.slug);
  if (!a) notFound();

  const heightFtIn = a.height_cm
    ? `${Math.floor(a.height_cm / 30.48)}'${Math.round((a.height_cm / 2.54) % 12)}"`
    : null;
  const weightLb = a.weight_kg ? Math.round(a.weight_kg * 2.205) : null;

  return (
    <main className="print-page mx-auto max-w-4xl bg-white shadow-sm md:my-8 md:rounded-2xl md:border md:border-[var(--line)]">
      <header className="rounded-t-2xl bg-navy-900 px-6 py-10 text-white md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-300">
              Class of {a.grad_year} · {a.country}
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight md:text-5xl">
              {a.full_name}
            </h1>
            <p className="mt-2 text-navy-200">
              {a.sport} · {a.position}
              {heightFtIn && ` · ${heightFtIn} / ${weightLb} lb (${a.height_cm} cm / ${a.weight_kg} kg)`}
            </p>
          </div>
          <PrintButton />
        </div>

        {a.metrics.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {a.metrics.slice(0, 4).map((m) => (
              <div key={m.label} className="rounded-lg bg-navy-800/80 px-4 py-3">
                <div className="font-mono text-xl font-semibold">{m.value}</div>
                <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-navy-300">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </header>

      <div className="grid gap-8 px-6 py-8 md:grid-cols-3 md:px-10">
        <div className="space-y-8 md:col-span-2">
          {a.bio && (
            <section>
              <SectionTitle>About</SectionTitle>
              <p className="mt-2 text-sm leading-relaxed text-navy-900">{a.bio}</p>
            </section>
          )}

          {a.video_links.length > 0 && (
            <section>
              <SectionTitle>Highlight video</SectionTitle>
              <ul className="mt-2 space-y-2">
                {a.video_links.map((v) => (
                  <li key={v.url}>
                    <a href={v.url} target="_blank" rel="noreferrer"
                      className="card block p-3 text-sm font-medium text-navy-800 hover:bg-navy-50">
                      ▶ {v.title ?? v.url}
                      <span className="mt-0.5 block font-mono text-xs font-normal text-[var(--ink-soft)]">{v.url}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {a.metrics.length > 0 && (
            <section>
              <SectionTitle>Athletic</SectionTitle>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {a.metrics.map((m) => (
                  <div key={m.label} className="stat-block">
                    <div className="stat-value !text-lg">{m.value}</div>
                    <div className="stat-label">{m.label}</div>
                  </div>
                ))}
              </div>
              {a.awards.length > 0 && (
                <ul className="mt-3 list-inside list-disc text-sm text-navy-900">
                  {a.awards.map((w) => <li key={w}>{w}</li>)}
                </ul>
              )}
            </section>
          )}
        </div>

        <aside className="space-y-8">
          <section>
            <SectionTitle>Academics</SectionTitle>
            <dl className="mt-2 space-y-2 text-sm">
              <Row k="GPA" v={a.gpa} />
              <Row k="SAT" v={a.sat} />
              <Row k="ACT" v={a.act} />
              <Row k="DET" v={a.det} />
            </dl>
            {a.academic_honors.length > 0 && (
              <ul className="mt-3 list-inside list-disc text-sm text-navy-900">
                {a.academic_honors.map((h) => <li key={h}>{h}</li>)}
              </ul>
            )}
          </section>

          <section>
            <SectionTitle>Contact</SectionTitle>
            <dl className="mt-2 space-y-2 text-sm">
              <Row k="Email" v={a.email} />
              <Row k="Phone" v={a.phone} />
            </dl>
            {a.social_links.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noreferrer"
                className="mt-2 block break-all font-mono text-xs text-navy-700 underline">
                {s.url}
              </a>
            ))}
          </section>
        </aside>
      </div>

      <footer className="border-t border-[var(--line)] px-6 py-4 text-center text-xs text-[var(--ink-soft)] md:px-10">
        Recruiting profile · {a.full_name}
      </footer>
    </main>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="border-b border-[var(--line)] pb-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-navy-800">
      {children}
    </h2>
  );
}
function Row({ k, v }: { k: string; v: string | number | null }) {
  if (v === null || v === undefined || v === "") return null;
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-[var(--ink-soft)]">{k}</dt>
      <dd className="font-mono font-semibold text-navy-950">{v}</dd>
    </div>
  );
}
