import type { Project } from "@/lib/types";
import ProjectCard from "./ProjectCard";
import Section from "./Section";

export default function Projects({ projects, title }: { projects: Project[]; title: string }) {
  // Input is newest first; the newest featured project moves to the large slot.
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p !== featured);

  return (
    <Section id="projects" eyebrow="Selected work" title={title}>
      {!featured ? (
        <p className="text-gray-400">Projects are coming soon.</p>
      ) : (
        <ul className="grid grid-flow-dense gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <li className="sm:col-span-2 lg:row-span-2">
            <ProjectCard project={featured} large />
          </li>
          {rest.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
