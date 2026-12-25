"use client";

import { motion } from "framer-motion";
import type { SiteContent } from "@/lib/site-content";
import ButtonLink from "./ButtonLink";
import CountUp from "./CountUp";
import Portrait from "./Portrait";
import RoleRotator from "./RoleRotator";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const letter = { hidden: { opacity: 0, y: "0.5em", rotate: 8 }, show: { opacity: 1, y: 0, rotate: 0 } };

export default function Hero({ content }: { content: SiteContent }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10" />
      <div aria-hidden="true" className="aurora absolute -left-40 -top-40 -z-10 h-[36rem] w-[36rem] rounded-full bg-accent/30 blur-[130px]" />
      <div aria-hidden="true" className="aurora absolute -right-32 top-40 -z-10 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px] [animation-delay:-7s]" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-12 pt-14 lg:min-h-[82vh] lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-gray-300">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_#34d399]" />
            {content.role}{content.experience[0]?.company && ` at ${content.experience[0].company}`} · {content.location}
          </p>
          <h1 id="hero-title" aria-label={content.name} className="mt-6 text-7xl font-bold leading-[0.9] tracking-tighter sm:text-8xl xl:text-9xl">
            <motion.span aria-hidden="true" variants={container} initial="hidden" animate="show" className="block">
              {content.name.split(" ").map((word, i) => (
                <span key={i} className="block whitespace-nowrap">
                  {Array.from(word).map((char, j) => (
                    <motion.span key={j} variants={letter} className={`inline-block ${i > 0 ? "text-cyan-300" : ""}`}><span className="hover-letter">{char}</span></motion.span>
                  ))}
                </span>
              ))}
            </motion.span>
          </h1>
          <RoleRotator roles={content.roles} />
          <p className="mt-4 max-w-md text-lg text-gray-400">{content.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects">View Projects</ButtonLink>
            <ButtonLink href="#contact" variant="ghost">Contact Me</ButtonLink>
            {content.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="px-2 py-2 text-sm font-semibold text-gray-400 underline-offset-4 hover:text-foreground hover:underline">
                {s.label}<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6">
            {content.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="text-sm text-gray-400">{stat.label}</dt>
                <dd className="text-3xl font-bold"><CountUp value={stat.value} /></dd>
              </div>
            ))}
          </dl>
        </div>
        <Portrait photo={content.photo} name={content.name} />
      </div>
    </section>
  );
}
