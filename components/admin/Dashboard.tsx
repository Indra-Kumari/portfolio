"use client";

import { useState, useTransition } from "react";
import { deleteProject, logout } from "@/app/admin/actions";
import type { SiteContent } from "@/lib/site-content";
import type { Project } from "@/lib/types";
import ContentEditor from "./ContentEditor";
import ProjectForm from "./ProjectForm";

export default function Dashboard({ projects, content }: { projects: Project[]; content: SiteContent }) {
  const [tab, setTab] = useState<"projects" | "content">("projects");
  const [editing, setEditing] = useState<Project | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function edit(project: Project | null) {
    setEditing(project);
    setFormKey((k) => k + 1);
    window.scrollTo({ top: 0 });
  }

  function remove(project: Project) {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
    startTransition(async () => {
      const result = await deleteProject(project.id);
      setError(result.error ?? "");
      if (!result.error && editing?.id === project.id) edit(null);
    });
  }

  return (
    <>
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <form action={logout}>
          <button type="submit" className="btn btn-ghost">Log out</button>
        </form>
      </div>

      <div className="mb-8 flex gap-2">
        {([["projects", "Projects"], ["content", "Site content"]] as const).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)} className={`btn ${tab === id ? "btn-primary" : "btn-ghost"}`}>
            {label}
          </button>
        ))}
      </div>

      <div hidden={tab !== "content"}>
        <ContentEditor content={content} />
      </div>

      <div hidden={tab !== "projects"}>
      <ProjectForm key={formKey} project={editing} onDone={() => edit(null)} />

      <h2 className="mb-4 mt-12 text-2xl font-bold">Your projects ({projects.length})</h2>
      <p role="alert" className="text-red-400">{error}</p>
      <ul className="space-y-3">
        {projects.map((project) => (
          <li key={project.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
            <span className="font-semibold">
              {project.title}
              {project.featured && <span className="ml-2 rounded-full border border-accent px-2 py-0.5 text-xs">Featured</span>}
            </span>
            <span className="flex gap-2">
              <button type="button" onClick={() => edit(project)} className="btn btn-ghost">
                Edit<span className="sr-only"> {project.title}</span>
              </button>
              <button type="button" disabled={pending} onClick={() => remove(project)} className="btn btn-ghost text-red-400">
                Delete<span className="sr-only"> {project.title}</span>
              </button>
            </span>
          </li>
        ))}
      </ul>
      </div>
    </>
  );
}
