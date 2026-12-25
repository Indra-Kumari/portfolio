import { createClient } from "@supabase/supabase-js";
import { cache } from "react";
import { defaultContent, toContent, type SiteContent } from "./site-content";
import { isSupabaseConfigured, supabaseKey, supabaseUrl } from "./supabase/env";

export const getContent = cache(async (): Promise<SiteContent> => {
  if (!isSupabaseConfigured) return defaultContent;

  const supabase = createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false } });
  const { data, error } = await supabase.from("site_content").select("data").maybeSingle();

  // PGRST205: supabase/content.sql has not been run yet.
  if (error?.code === "PGRST205") return defaultContent;
  if (error) throw new Error(`Could not load site content: ${error.message}`);
  return data ? toContent(data.data) : defaultContent;
});
