"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/lib/types";
import { useTilt } from "./useTilt";

type Props = { project: Project; large?: boolean };

export default function ProjectCard({ project, large = false }: Props) {
  const { title, description, image_url, tech_tags, live_url, github_url } = project;
  const tilt = useTilt(large ? 6 : 10);
  const links = [
    { label: "Live demo", href: live_url },
    { label: "GitHub", href: github_url },
  ];

  return (
    <motion.article
      className={`card spotlight group flex h-full flex-col overflow-hidden ${large ? "lg:flex-row" : ""} transition-[box-shadow,border-color] hover:border-accent/50 hover:shadow-[0_0_40px_-8px_#22d3ee]`}
      style={tilt.style}
      {...tilt.handlers}
      whileHover={{ y: -8, scale: 1.015 }}
    >
      <div className={`relative w-full overflow-hidden bg-white/5 ${large ? "aspect-video lg:aspect-auto lg:min-h-72 lg:w-1/2" : "aspect-[2/1] lg:aspect-[12/5]"}`}>
        {image_url && (
          <Image
            src={image_url}
            alt={`Cover image for ${title}`}
            fill
            sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
            unoptimized={image_url.startsWith("blob:") || image_url.endsWith(".svg")}
            preload={large}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className={large ? "flex flex-col justify-center p-6 lg:w-1/2 lg:p-10" : "p-5"}>
        <h3 className={`title-hover font-bold ${large ? "text-2xl sm:text-3xl" : "text-lg"}`}>{title}</h3>
        <p className={`mt-2 text-gray-400 ${large ? "" : "text-sm"}`}>{description}</p>
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2 text-xs">
          {tech_tags.map((tag) => (
            <li key={tag} className="rounded-full border border-white/10 px-3 py-1">{tag}</li>
          ))}
        </ul>
        <div className="mt-4 flex gap-5 text-sm font-semibold">
          {links.map(({ label, href }) =>
            href ? (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="py-1 underline decoration-accent underline-offset-4">
                {label}<span className="sr-only"> for {title} (opens in a new tab)</span>
              </a>
            ) : null,
          )}
        </div>
      </div>
    </motion.article>
  );
}
