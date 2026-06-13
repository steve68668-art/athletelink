"use client";
// Email + password login and Google OAuth via Supabase Auth.
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [next, setNext] = useState("/dashboard");

  // Read ?next / ?error from the URL without useSearchParams (avoids the
  // "useSearchParams must be wrapped in Suspense" build error).
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("next")) setNext(p.get("next")!);
    if (p.get("error") === "auth") setError("Could not complete sign-in. Please try again.");
  }, []);

  async function signInWithEmail(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push(next);
    router.refresh();
  }

  async function signInWithGoogle() {
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    if (error) setError(error.message);
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="card w-full max-w-sm p-8">
        <Link href="/" className="font-display text-lg font-bold tracking-tight text-navy-950">
          Athlete<span className="text-navy-500">Link</span>
        </Link>
        <h1 className="mt-4 font-display text-2xl font-bold text-navy-950">Welcome back</h1>
        <p className="mt-1 text-sm text-[var(--ink-soft)]">Log in to your recruiting dashboard.</p>

        <button onClick={signInWithGoogle} className="btn-secondary mt-6 w-full">
          Continue with Google
        </button>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-[var(--line)]" /> or <span className="h-px flex-1 bg-[var(--line)]" />
        </div>

        <form onSubmit={signInWithEmail} className="space-y-3">
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" type="email" required autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input" placeholder="you@example.com" />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input id="password" type="password" required autoComplete="current-password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input" placeholder="••••••••" />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "Logging in…" : "Log in"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-[var(--ink-soft)]">
          New here?{" "}
          <Link href="/signup" className="font-medium text-navy-700 underline">Create an account</Link>
        </p>
      </div>
    </main>
  );
}
