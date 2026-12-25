import type { SiteContent } from "@/lib/site-content";
import Section from "./Section";
import SkillSphere from "./SkillSphere";

// Bento rhythm: wide+narrow, then narrow+wide. A card left alone fills its row.
function span(index: number, total: number) {
  if (index === total - 1 && index % 2 === 0) return "lg:col-span-3";
  return index % 4 === 0 || index % 4 === 3 ? "lg:col-span-2" : "";
}

export default function Skills({ content }: { content: SiteContent }) {
  return (
    <Section id="skills" eyebrow="Toolbox" title={content.headings.skills}>
      <SkillSphere skills={[...new Set(content.skills.flatMap((s) => s.items))].slice(0, 24)} />
      <div className="grid gap-5 lg:grid-cols-3">
        {content.skills.map(({ group, items }, index) => (
          <div key={group} className={`card spotlight p-6 sm:p-8 ${span(index, content.skills.length)}`}>
            <p aria-hidden="true" className="text-sm font-bold text-accent">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="title-hover mb-5 mt-1 text-2xl font-bold">{group}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <li key={skill} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent/15">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
