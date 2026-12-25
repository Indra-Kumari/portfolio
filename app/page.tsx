import About from "@/components/About";
import Background3D from "@/components/Background3D";
import CursorRing from "@/components/CursorRing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import ScrollProgress from "@/components/ScrollProgress";
import Skills from "@/components/Skills";
import { getContent } from "@/lib/content";
import { getProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export const revalidate = 60;

export default async function Home() {
  const [projects, content] = await Promise.all([getProjects(), getContent()]);

  // Structured data so search engines know who this page is about.
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: content.name,
    jobTitle: content.role,
    url: site.url,
    sameAs: content.socials.map((s) => s.href),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent-strong focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Background3D />
      <CursorRing />
      <ScrollProgress />
      <Navbar name={content.name} />
      <main id="main">
        <Hero content={content} />
        <Marquee content={content} />
        <Projects projects={projects} title={content.headings.projects} />
        <Skills content={content} />
        <About content={content} />
        <Contact content={content} />
      </main>
      <Footer content={content} />
    </>
  );
}
