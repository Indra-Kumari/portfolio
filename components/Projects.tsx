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
        <ul className="flex flex-wrap justify-center gap-5">
          <li className="w-full">
            <ProjectCard project={featured} large />
          </li>
          {rest.map((project) => (
            <li key={project.id} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc((100%-2.5rem)/3)]">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
