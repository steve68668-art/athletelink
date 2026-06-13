// Supabase query helpers (browser client). RLS enforces per-user access.
import { createClient } from "@/lib/supabase/client";
import type { Athlete, CrmEntry, CrmStatus, EmailKind } from "@/lib/types";

/** Maps a DB athlete row into the app's Athlete shape (nulls -> safe arrays). */
function rowToAthlete(row: Record<string, unknown> | null): Athlete | null {
  if (!row) return null;
  return {
    ...(row as unknown as Athlete),
    metrics: (row.metrics as Athlete["metrics"]) ?? [],
    awards: (row.awards as string[]) ?? [],
    academic_honors: (row.academic_honors as string[]) ?? [],
    video_links: (row.video_links as Athlete["video_links"]) ?? [],
    social_links: (row.social_links as Athlete["social_links"]) ?? [],
  };
}

export async function getCurrentUser() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function getMyAthlete(): Promise<Athlete | null> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data, error } = await supabase
    .from("athletes")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();
  if (error) throw error;
  return rowToAthlete(data as Record<string, unknown> | null);
}

/** Upsert the signed-in user's recruiting profile. Requires slug + full_name. */
export async function upsertMyAthlete(athlete: Athlete) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");

  // id is always the authenticated user's id, regardless of the local value.
  const row = { ...athlete, id: user.id };
  const { error } = await supabase.from("athletes").upsert(row, { onConflict: "id" });
  if (error) throw error;
}

export async function getPublicAthlete(slug: string): Promise<Athlete | null> {
  const supabase = createClient();
  const { data } = await supabase
    .from("athletes")
    .select("*")
    .eq("slug", slug)
    .eq("is_public", true)
    .maybeSingle();
  return rowToAthlete(data as Record<string, unknown> | null);
}

export async function listCrm(): Promise<CrmEntry[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("crm_entries")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as CrmEntry[];
}

export async function addCrmEntry(
  entry: Pick<CrmEntry, "school_name" | "coach_name" | "coach_email">
): Promise<CrmEntry> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");
  const { data, error } = await supabase
    .from("crm_entries")
    .insert({ ...entry, athlete_id: user.id, status: "not_contacted" })
    .select()
    .single();
  if (error) throw error;
  return data as CrmEntry;
}

export async function updateCrmEntry(id: string, patch: Partial<CrmEntry>) {
  const supabase = createClient();
  const clean: Record<string, unknown> = { ...patch };
  delete clean.id;
  delete clean.athlete_id;
  delete clean.created_at;
  delete clean.updated_at;
  const { error } = await supabase.from("crm_entries").update(clean).eq("id", id);
  if (error) throw error;
}

export async function moveCrmEntry(id: string, status: CrmStatus) {
  const supabase = createClient();
  const { error } = await supabase.from("crm_entries").update({ status }).eq("id", id);
  if (error) throw error;
}

export async function deleteCrmEntry(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from("crm_entries").delete().eq("id", id);
  if (error) throw error;
}

export async function saveGeneratedEmail(payload: {
  kind: EmailKind;
  subject: string;
  body: string;
}) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");
  const { error } = await supabase
    .from("generated_emails")
    .insert({ ...payload, athlete_id: user.id });
  if (error) throw error;
}
