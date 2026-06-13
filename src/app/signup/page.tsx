"use client";
// Email + password sign-up and Google OAuth via Supabase Auth.
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needsConfirm, setNeedsConfirm] = useState(false);

  async function signUp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${location.origin}/auth/callback?next=/dashboard`,
      },
    });
    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }
    // If the project requires email confirmation, there is no session yet.
    if (data.session) {
      router.push("/dashboard");
      router.refresh();
    } else {
      setNeedsConfirm(true);
    }
  }

  async function signUpWithGoogle() {
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/auth/callback?next=/dashboard` },
    });
    if (error) setError(error.message);
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="card w-full max-w-sm p-8">
        <Link href="/" className="font-display text-lg font-bold tracking-tight text-navy-950">
          Athlete<span className="text-navy-500">Link</span>
        </Link>

        {needsConfirm ? (
          <div className="mt-6">
            <h1 className="font-display text-2xl font-bold text-navy-950">Check your email</h1>
            <p className="mt-3 rounded-lg bg-navy-50 p-3 text-sm text-navy-800">
              We sent a confirmation link to <b>{email}</b>. Click it to activate your account, then log in.
            </p>
            <Link href="/login" className="btn-secondary mt-4 w-full">Back to log in</Link>
          </div>
        ) : (
          <>
            <h1 className="mt-4 font-display text-2xl font-bold text-navy-950">Create your account</h1>
            <p className="mt-1 text-sm text-[var(--ink-soft)]">Start building your recruiting profile.</p>

            <button onClick={signUpWithGoogle} className="btn-secondary mt-6 w-full">
              Continue with Google
            </button>

            <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
              <span className="h-px flex-1 bg-[var(--line)]" /> or <span className="h-px flex-1 bg-[var(--line)]" />
            </div>

            <form onSubmit={signUp} className="space-y-3">
              <div>
                <label className="label" htmlFor="name">Full name</label>
                <input id="name" type="text" required value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="input" placeholder="Christian Park" />
              </div>
              <div>
                <label className="label" htmlFor="email">Email</label>
                <input id="email" type="email" required autoComplete="email" value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input" placeholder="you@example.com" />
              </div>
              <div>
                <label className="label" htmlFor="password">Password</label>
                <input id="password" type="password" required minLength={6} autoComplete="new-password" value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input" placeholder="At least 6 characters" />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button type="submit" className="btn-primary w-full" disabled={loading}>
                {loading ? "Creating account…" : "Create account"}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-[var(--ink-soft)]">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-navy-700 underline">Log in</Link>
            </p>
          </>
        )}
      </div>
    </main>
  );
}
