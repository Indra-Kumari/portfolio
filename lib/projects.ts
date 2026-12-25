import { createClient } from "@supabase/supabase-js";
import fallback from "@/data/projects.json";
import { isSupabaseConfigured, supabaseKey, supabaseUrl } from "./supabase/env";
import type { Project } from "./types";

/** Public read with no cookies, so the home page can be cached and revalidated. */
export async function getProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured) return fallback;

  const supabase = createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false } });
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  // PGRST205: the table is not there yet (supabase/schema.sql has not been run).
  if (error?.code === "PGRST205") return fallback;
  // Throwing keeps the last good cached page instead of publishing an empty one.
  if (error) throw new Error(`Could not load projects: ${error.message}`);
  return data as Project[];
}
