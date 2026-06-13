"use client";
// Settings — account info, public profile link, and logout.

import { useEffect, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import LogoutButton from "@/components/LogoutButton";
import { getCurrentUser, getMyAthlete } from "@/lib/queries";

export default function SettingsPage() {
  const [email, setEmail] = useState<string | null>(null);
  const [slug, setSlug] = useState<string | null>(null);
  const [isPublic, setIsPublic] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [user, athlete] = await Promise.all([getCurrentUser(), getMyAthlete()]);
        setEmail(user?.email ?? null);
        setSlug(athlete?.slug ?? null);
        setIsPublic(athlete?.is_public ?? false);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <AppShell>
      <h1 className="font-display text-2xl font-bold text-navy-950">Settings</h1>
      <p className="mt-1 text-sm text-[var(--ink-soft)]">Account and profile basics.</p>

      <div className="mt-6 max-w-lg space-y-4">
        <div className="card p-5">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-navy-900">Account</h2>
          <div className="mt-3 flex justify-between text-sm">
            <span className="text-[var(--ink-soft)]">Email</span>
            <span className="font-mono text-navy-950">{loading ? "…" : email ?? "—"}</span>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-navy-900">Public profile</h2>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-[var(--ink-soft)]">Status</span>
            <span className={isPublic ? "font-medium text-emerald-600" : "font-medium text-navy-700"}>
              {loading ? "…" : isPublic ? "Public" : "Private"}
            </span>
          </div>
          {slug && (
            <div className="mt-2 flex items-center justify-between gap-3 text-sm">
              <span className="break-all font-mono text-xs text-navy-700">/player/{slug}</span>
              <Link href={`/player/${slug}`} className="btn-secondary shrink-0">Open</Link>
            </div>
          )}
          <Link href="/profile" className="btn-secondary mt-4 inline-flex">Edit profile & visibility</Link>
        </div>

        <div className="card p-5">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-navy-900">Session</h2>
          <div className="mt-3">
            <LogoutButton />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
