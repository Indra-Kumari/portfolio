"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { toContent, type SiteContent } from "@/lib/site-content";
import { BUCKET } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export type ActionResult = { error?: string };

// Server actions are public endpoints, so each one checks the user again.
async function requireAdmin() {
  const supabase = await createClient();
  const { data } = await supabase.rpc("is_admin");
  if (data !== true) redirect("/admin/login");
  return supabase;
}

type Client = Awaited<ReturnType<typeof requireAdmin>>;

async function removeImage(supabase: Client, url: string | null | undefined) {
  const path = url?.split(`/object/public/${BUCKET}/`)[1];
  if (path) await supabase.storage.from(BUCKET).remove([decodeURIComponent(path)]);
}

export async function login(_previous: ActionResult, formData: FormData): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
  });
  if (error) return { error: "Wrong email or password." };

  const { data } = await supabase.rpc("is_admin");
  if (data !== true) {
    await supabase.auth.signOut();
    return { error: "This account is not an admin." };
  }
  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveProject(formData: FormData): Promise<ActionResult> {
  const supabase = await requireAdmin();
  const field = (name: string) => String(formData.get(name) ?? "").trim();
  const id = field("id");

  const project = {
    title: field("title"),
    description: field("description"),
    image_url: field("image_url") || null,
    tech_tags: field("tech_tags").split(",").map((t) => t.trim()).filter(Boolean),
    live_url: field("live_url") || null,
    github_url: field("github_url") || null,
    featured: formData.get("featured") === "on",
  };

  if (!project.title || !project.description) return { error: "Title and description are required." };
  for (const url of [project.live_url, project.github_url]) {
    if (url && !/^https?:\/\//i.test(url)) return { error: "Links must start with http:// or https://" };
  }

  const previous = id
    ? (await supabase.from("projects").select("image_url").eq("id", id).single()).data
    : null;

  const query = id
    ? supabase.from("projects").update(project).eq("id", id)
    : supabase.from("projects").insert(project);
  const { data: saved, error } = await query.select("id").single();
  if (error) return { error: error.message };

  if (project.featured) {
    const { error: featuredError } = await supabase.from("projects").update({ featured: false }).neq("id", saved.id);
    if (featuredError) return { error: featuredError.message };
  }
  if (previous?.image_url !== project.image_url) await removeImage(supabase, previous?.image_url);

  revalidatePath("/");
  revalidatePath("/admin");
  return {};
}

export async function deleteProject(id: string): Promise<ActionResult> {
  const supabase = await requireAdmin();
  const { data, error } = await supabase.from("projects").delete().eq("id", id).select("image_url").single();
  if (error) return { error: error.message };
  await removeImage(supabase, data.image_url);
  revalidatePath("/");
  revalidatePath("/admin");
  return {};
}

export async function saveContent(content: SiteContent): Promise<ActionResult> {
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from("site_content")
    .upsert({ id: 1, data: toContent(content), updated_at: new Date().toISOString() });
  if (error) {
    return { error: error.code === "PGRST205" ? "Run supabase/content.sql in the Supabase SQL Editor first." : error.message };
  }
  revalidatePath("/", "layout");
  return {};
}
