"use client";

import Image from "next/image";
import { useState } from "react";
import { saveContent } from "@/app/admin/actions";
import { toContent, type SiteContent } from "@/lib/site-content";
import { createClient } from "@/lib/supabase/client";
import { BUCKET } from "@/lib/supabase/env";

type Row = Record<string, string>;
type Field = { key: string; label: string; long?: boolean };

const commas = (v: string) => v.split(",").map((s) => s.trim()).filter(Boolean);
const lines = (v: string) => v.split("\n").map((s) => s.trim()).filter(Boolean);

const LISTS = {
  experience: { title: "Experience", add: "Add job", fields: [{ key: "role", label: "Role" }, { key: "company", label: "Company" }, { key: "period", label: "Dates (e.g. Dec 2025 – Present)" }, { key: "points", label: "What you did (one point per line)", long: true }] },
  education: { title: "Education", add: "Add education", fields: [{ key: "title", label: "Degree or course" }, { key: "place", label: "School" }, { key: "period", label: "Years" }] },
  skills: { title: "Skills", add: "Add skill group", fields: [{ key: "group", label: "Group name" }, { key: "items", label: "Skills (comma separated)", long: true }] },
  socials: { title: "Contact links", add: "Add link", fields: [{ key: "label", label: "Name (e.g. GitHub)" }, { key: "href", label: "Link (https://…)" }] },
  stats: { title: "Hero numbers", add: "Add number", fields: [{ key: "value", label: "Value" }, { key: "label", label: "Label" }] },
} satisfies Record<string, { title: string; add: string; fields: Field[] }>;

type ListName = keyof typeof LISTS;

function toDraft(c: SiteContent) {
  return {
    text: {
      name: c.name, role: c.role, roles: c.roles.join(", "), tagline: c.tagline, location: c.location,
      email: c.email, about: c.about, learning: c.learning.join(", "),
    } as Row,
    headings: { ...c.headings } as Row,
    lists: {
      experience: c.experience.map((e) => ({ ...e, points: e.points.join("\n") })),
      education: c.education.map((e) => ({ ...e })),
      skills: c.skills.map((s) => ({ group: s.group, items: s.items.join(", ") })),
      socials: c.socials.map((s) => ({ ...s })),
      stats: c.stats.map((s) => ({ ...s })),
    } as Record<ListName, Row[]>,
  };
}

function Input({ label, value, long, onChange }: { label: string; value: string; long?: boolean; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm">{label}</span>
      {long ? (
        <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)} className="field" />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} className="field" />
      )}
    </label>
  );
}

export default function ContentEditor({ content }: { content: SiteContent }) {
  const [draft, setDraft] = useState(() => toDraft(content));
  const [photo, setPhoto] = useState(content.photo);
  const [status, setStatus] = useState({ error: false, message: "" });
  const [busy, setBusy] = useState(false);

  const text = (key: string, label: string, long?: boolean) => (
    <Input label={label} long={long} value={draft.text[key]} onChange={(v) => setDraft((d) => ({ ...d, text: { ...d.text, [key]: v } }))} />
  );

  const setList = (name: ListName, change: (rows: Row[]) => Row[]) =>
    setDraft((d) => ({ ...d, lists: { ...d.lists, [name]: change(d.lists[name]) } }));

  async function uploadPhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type) || file.size > 5 * 1024 * 1024) {
      setStatus({ error: true, message: "Choose a JPG, PNG, WebP or AVIF image under 5 MB." });
      return;
    }
    setBusy(true);
    const storage = createClient().storage.from(BUCKET);
    const path = `profile-${crypto.randomUUID()}.${file.type.split("/")[1]}`;
    const { error } = await storage.upload(path, file);
    if (!error) setPhoto(storage.getPublicUrl(path).data.publicUrl);
    setStatus({ error: Boolean(error), message: error ? error.message : "Photo uploaded. Click Save to publish it." });
    setBusy(false);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    const { text: t, headings, lists } = draft;
    const content = toContent({
      ...t,
      photo,
      headings,
      roles: commas(t.roles),
      learning: commas(t.learning),
      experience: lists.experience.map((e) => ({ ...e, points: lines(e.points) })),
      education: lists.education,
      skills: lists.skills.map((s) => ({ group: s.group, items: commas(s.items) })),
      socials: lists.socials,
      stats: lists.stats,
    });
    const dropped = lists.socials.length - content.socials.length;
    if (dropped > 0) {
      setStatus({ error: true, message: "Each contact link needs a name and an address starting with https://" });
    } else {
      const result = await saveContent(content);
      setStatus({ error: Boolean(result.error), message: result.error ?? "Saved. Refresh your site to see the changes." });
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <fieldset className="card grid gap-4 p-6 md:grid-cols-2">
        <legend className="sr-only">Profile</legend>
        <h2 className="text-2xl font-bold md:col-span-2">Profile</h2>
        {text("name", "Name")}
        {text("role", "Job title")}
        {text("roles", "Rotating titles (comma separated)")}
        {text("location", "Location")}
        {text("email", "Email shown on the site")}
        {text("tagline", "Tagline")}
        <div className="md:col-span-2">{text("about", "About me", true)}</div>
        <div className="md:col-span-2">{text("learning", "Currently learning (comma separated)")}</div>
        <div className="flex flex-wrap items-center gap-4 md:col-span-2">
          <span className="relative h-24 w-24 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <Image src={photo} alt="Current profile photo" fill sizes="96px" className="object-cover" />
          </span>
          <label className="block">
            <span className="mb-1 block text-sm">New photo (a transparent background looks best)</span>
            <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={uploadPhoto} className="field" />
          </label>
        </div>
      </fieldset>

      {(Object.keys(LISTS) as ListName[]).map((name) => {
        const { title, add, fields } = LISTS[name];
        const rows = draft.lists[name];
        return (
          <fieldset key={name} className="card space-y-4 p-6">
            <legend className="sr-only">{title}</legend>
            <h2 className="text-2xl font-bold">{title}</h2>
            {rows.map((row, i) => (
              <div key={i} className="space-y-3 rounded-xl border border-white/10 p-4">
                <div className="grid gap-3 md:grid-cols-2">
                  {(fields as Field[]).map((f) => (
                    <div key={f.key} className={f.long ? "md:col-span-2" : ""}>
                      <Input label={f.label} long={f.long} value={row[f.key] ?? ""} onChange={(v) => setList(name, (all) => all.map((r, j) => (j === i ? { ...r, [f.key]: v } : r)))} />
                    </div>
                  ))}
                </div>
                <div className="flex gap-4 text-sm">
                  {i > 0 && (
                    <button type="button" onClick={() => setList(name, (all) => all.map((r, j) => (j === i - 1 ? all[i] : j === i ? all[i - 1] : r)))} className="py-1 underline">Move up</button>
                  )}
                  <button type="button" onClick={() => setList(name, (all) => all.filter((_, j) => j !== i))} className="py-1 text-red-400 underline">Remove</button>
                </div>
              </div>
            ))}
            <button type="button" onClick={() => setList(name, (all) => [...all, {}])} className="btn btn-ghost">+ {add}</button>
          </fieldset>
        );
      })}

      <fieldset className="card grid gap-4 p-6 md:grid-cols-2">
        <legend className="sr-only">Section headings</legend>
        <h2 className="text-2xl font-bold md:col-span-2">Section headings</h2>
        {(["projects", "skills", "about", "contact"] as const).map((key) => (
          <Input key={key} label={`${key[0].toUpperCase()}${key.slice(1)} heading`} value={draft.headings[key]} onChange={(v) => setDraft((d) => ({ ...d, headings: { ...d.headings, [key]: v } }))} />
        ))}
      </fieldset>

      <div className="sticky bottom-4 flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-background/90 p-4 backdrop-blur">
        <button type="submit" disabled={busy} className="btn btn-primary">{busy ? "Working…" : "Save changes"}</button>
        <p role="status" className={status.error ? "text-red-400" : "text-green-400"}>{status.message}</p>
      </div>
    </form>
  );
}
