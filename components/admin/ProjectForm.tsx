"use client";

import { useEffect, useState } from "react";
import { saveProject } from "@/app/admin/actions";
import ProjectCard from "@/components/ProjectCard";
import { createClient } from "@/lib/supabase/client";
import { BUCKET } from "@/lib/supabase/env";
import type { Project } from "@/lib/types";

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export default function ProjectForm({ project, onDone }: { project: Project | null; onDone: () => void }) {
  const [values, setValues] = useState({
    title: project?.title ?? "",
    description: project?.description ?? "",
    tech_tags: project?.tech_tags.join(", ") ?? "",
    live_url: project?.live_url ?? "",
    github_url: project?.github_url ?? "",
    featured: project?.featured ?? false,
  });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Free the temporary preview URL when it is replaced or the form closes.
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const bind = (name: "title" | "description" | "tech_tags" | "live_url" | "github_url") => ({
    name,
    value: values[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [name]: e.target.value })),
    className: "field",
  });

  function pickFile(event: React.ChangeEvent<HTMLInputElement>) {
    const next = event.target.files?.[0] ?? null;
    if (next && (!TYPES.includes(next.type) || next.size > MAX_BYTES)) {
      event.target.value = "";
      setError("Choose a JPG, PNG, WebP or AVIF image under 5 MB.");
      return;
    }
    setError("");
    setFile(next);
    setPreview(next ? URL.createObjectURL(next) : null);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.delete("image");
    setSaving(true);
    setError("");

    const storage = createClient().storage.from(BUCKET);
    let uploaded: string | null = null;
    try {
      let imageUrl = project?.image_url ?? "";
      if (file) {
        const path = `${crypto.randomUUID()}.${file.type.split("/")[1]}`;
        const { error: uploadError } = await storage.upload(path, file);
        if (uploadError) throw new Error(uploadError.message);
        uploaded = path;
        imageUrl = storage.getPublicUrl(path).data.publicUrl;
      }
      formData.set("image_url", imageUrl);
      formData.set("id", project?.id ?? "");

      const result = await saveProject(formData);
      if (result.error) throw new Error(result.error);
      onDone();
    } catch (e) {
      if (uploaded) await storage.remove([uploaded]);
      setError(e instanceof Error ? e.message : "Could not save the project.");
    } finally {
      setSaving(false);
    }
  }

  const draft: Project = {
    id: "preview",
    title: values.title || "Project title",
    description: values.description || "Short description of the project.",
    image_url: preview ?? project?.image_url ?? null,
    tech_tags: values.tech_tags.split(",").map((t) => t.trim()).filter(Boolean),
    live_url: values.live_url || null,
    github_url: values.github_url || null,
    featured: values.featured,
    created_at: "",
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={submit} className="card space-y-4 p-6">
        <h2 className="text-2xl font-bold">{project ? "Edit project" : "Add project"}</h2>
        <label className="block"><span className="mb-1 block text-sm">Title</span><input required {...bind("title")} /></label>
        <label className="block"><span className="mb-1 block text-sm">Description</span><textarea required rows={3} {...bind("description")} /></label>
        <label className="block"><span className="mb-1 block text-sm">Tech tags (comma separated)</span><input {...bind("tech_tags")} /></label>
        <label className="block"><span className="mb-1 block text-sm">Live URL</span><input type="url" {...bind("live_url")} /></label>
        <label className="block"><span className="mb-1 block text-sm">GitHub URL</span><input type="url" {...bind("github_url")} /></label>
        <label className="block"><span className="mb-1 block text-sm">Image (max 5 MB)</span><input type="file" name="image" accept={TYPES.join(",")} onChange={pickFile} className="field" /></label>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="featured" checked={values.featured} onChange={(e) => setValues((v) => ({ ...v, featured: e.target.checked }))} className="h-5 w-5 accent-accent" />
          Featured (largest card)
        </label>
        <div className="flex gap-3">
          <button type="submit" disabled={saving} className="btn btn-primary">{saving ? "Saving…" : "Save"}</button>
          {project && <button type="button" onClick={onDone} className="btn btn-ghost">Cancel</button>}
        </div>
        <p role="alert" className="text-red-400">{error}</p>
      </form>
      <section aria-label="Live preview">
        <p className="mb-2 text-sm text-gray-400">Live preview</p>
        <ProjectCard project={draft} />
      </section>
    </div>
  );
}
