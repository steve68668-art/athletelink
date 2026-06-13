"use client";
// Sidebar layout shared by all authenticated pages.
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  LayoutDashboard, UserRound, Compass, KanbanSquare, MailPlus, Settings,
} from "lucide-react";
import LogoutButton from "@/components/LogoutButton";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/profile", label: "My Profile", icon: UserRound },
  { href: "/matches", label: "College Match", icon: Compass },
  { href: "/crm", label: "Recruiting CRM", icon: KanbanSquare },
  { href: "/emails", label: "Email Generator", icon: MailPlus },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-[var(--line)] bg-white md:flex">
        <div className="px-5 py-5">
          <Link href="/" className="font-display text-lg font-bold tracking-tight text-navy-950">
            Athlete<span className="text-navy-500">Link</span>
          </Link>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}
              className={clsx(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium",
                pathname === href || pathname.startsWith(`${href}/`)
                  ? "bg-navy-800 text-white"
                  : "text-[var(--ink-soft)] hover:bg-navy-50 hover:text-navy-900",
              )}>
              <Icon size={16} /> {label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-[var(--line)] p-3">
          <LogoutButton />
        </div>
      </aside>

      <div className="flex-1">
        {/* Mobile top nav */}
        <div className="flex items-center gap-2 overflow-x-auto border-b border-[var(--line)] bg-white px-4 py-3 md:hidden">
          {NAV.map(({ href, label }) => (
            <Link key={href} href={href}
              className={clsx(
                "whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium",
                pathname === href || pathname.startsWith(`${href}/`)
                  ? "bg-navy-800 text-white"
                  : "bg-navy-50 text-navy-800",
              )}>
              {label}
            </Link>
          ))}
          <LogoutButton className="ml-auto whitespace-nowrap rounded-full bg-navy-50 px-3 py-1.5 text-xs font-medium text-navy-800" />
        </div>
        <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}
