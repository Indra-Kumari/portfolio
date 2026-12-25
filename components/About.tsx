import type { SiteContent } from "@/lib/site-content";
import Section from "./Section";

export default function About({ content }: { content: SiteContent }) {
  return (
    <Section id="about" eyebrow="Who I am" title={content.headings.about}>
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="card spotlight p-6 sm:p-10 lg:col-span-2">
          <p className="text-xl leading-relaxed text-gray-200 sm:text-2xl">{content.about}</p>
        </div>
        <div className="card spotlight p-6 sm:p-8">
          <h3 className="title-hover text-xl font-bold">Currently learning</h3>
          <p className="mt-1 text-sm text-gray-400">Backend and AI engineering</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {content.learning.map((item) => (
              <li key={item} className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-sm">{item}</li>
            ))}
          </ul>
        </div>

        <div className="card spotlight p-6 sm:p-10 lg:col-span-2">
          <h3 className="title-hover mb-6 text-2xl font-bold">Experience</h3>
          <ol className="timeline">
            {content.experience.map((job) => (
              <li key={`${job.company}-${job.period}`} className="relative pb-8 pl-7 last:pb-0">
                <span aria-hidden="true" className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full bg-accent shadow-[0_0_14px_3px_rgb(34_211_238/0.6)]" />
                <p className="text-sm text-gray-400">{job.period}</p>
                <p className="text-lg font-bold">{job.role} <span className="text-cyan-300">@ {job.company}</span></p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-400 marker:text-accent">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
        <div className="card spotlight p-6 sm:p-8">
          <h3 className="title-hover mb-6 text-2xl font-bold">Education</h3>
          <ul className="space-y-6">
            {content.education.map((item) => (
              <li key={item.title}>
                <p className="text-sm text-gray-400">{item.period}</p>
                <p className="font-bold">{item.title}</p>
                <p className="text-gray-400">{item.place}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
