import type { SiteContent } from "@/lib/site-content";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";
import Section from "./Section";

export default function Contact({ content }: { content: SiteContent }) {
  return (
    <Section id="contact" eyebrow="Say hello" title={content.headings.contact}>
      <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-5">
          <div className="card spotlight flex-1 bg-gradient-to-br from-accent/25 to-transparent p-6 sm:p-8">
            <h3 className="title-hover text-2xl font-bold">Have a project or a role in mind?</h3>
            <p className="mt-3 text-gray-300">Tell me about it. Based in {content.location}.</p>
            <a href={`mailto:${content.email}`} className="mt-6 block break-all text-lg font-bold underline decoration-accent underline-offset-4">{content.email}</a>
            <CopyEmail email={content.email} />
          </div>
          <ul className="grid grid-cols-2 gap-5">
            {content.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="card spotlight flex items-center justify-between p-5 font-bold hover:border-accent/50">
                  {s.label}<span aria-hidden="true" className="text-accent">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
