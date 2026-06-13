// Landing page (public)
import Link from "next/link";

const STATS = [
  { value: "110+", label: "Schools in match DB" },
  { value: "4", label: "Divisions covered" },
  { value: "7", label: "Pipeline stages" },
  { value: "1", label: "Link to send coaches" },
];

const FEATURES = [
  {
    title: "Recruiting profile",
    body: "A coach-ready page at athletelink.com/player/you — academics, metrics, film, and a downloadable PDF resume.",
    href: "/profile",
  },
  {
    title: "College match engine",
    body: "Enter GPA, test scores, and athletic level. Get every school sorted into Reach, Target, and Safety with fit scores.",
    href: "/matches",
  },
  {
    title: "Recruiting CRM",
    body: "Track every coach, email, and follow-up on a Kanban board. No more spreadsheets and lost threads.",
    href: "/crm",
  },
  {
    title: "AI coach emails",
    body: "Intro, follow-up, and camp-inquiry emails written from your real profile data — professional and concise.",
    href: "/emails",
  },
];

export default function LandingPage() {
  return (
    <main>
      <header className="border-b border-[var(--line)] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-display text-lg font-bold tracking-tight text-navy-950">
            Athlete<span className="text-navy-500">Link</span>
          </span>
          <nav className="flex items-center gap-3">
            <Link href="/login" className="btn-secondary">Log in</Link>
            <Link href="/signup" className="btn-primary">Get started</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-500">
            For international student-athletes
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-navy-950 md:text-6xl">
            Get recruited by U.S. colleges — without the spreadsheet chaos.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ink-soft)]">
            One profile coaches actually open. A match engine that tells you
            where you stand. A pipeline that tracks every email. Built for
            athletes recruiting from outside the U.S.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/signup" className="btn-primary">Build my profile</Link>
            <Link href="/matches" className="btn-secondary">Try the match engine</Link>
          </div>

          {/* Signature: scoreboard stat strip */}
          <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="stat-block">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-4 md:grid-cols-2">
          {FEATURES.map((f) => (
            <Link key={f.title} href={f.href} className="card block p-6 transition-shadow hover:shadow-md">
              <h2 className="font-display text-xl font-semibold text-navy-950">{f.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">{f.body}</p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-[var(--line)] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-[var(--ink-soft)]">
          AthleteLink — LinkedIn × Common App × HubSpot, for student-athletes.
        </div>
      </footer>
    </main>
  );
}
