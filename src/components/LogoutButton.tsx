"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LogoutButton({ className }: { className?: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      onClick={logout}
      disabled={loading}
      className={
        className ??
        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[var(--ink-soft)] hover:bg-navy-50 hover:text-navy-900"
      }
    >
      <LogOut size={16} /> {loading ? "Logging out…" : "Log out"}
    </button>
  );
}
