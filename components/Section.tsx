"use client";

import { motion } from "framer-motion";
import HoverText from "./HoverText";

type Props = { id: string; eyebrow: string; title: string; children: React.ReactNode };

/** Section whose heading rises out of a mask and whose content tips up in 3D when scrolled into view. */
export default function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <motion.p
        className="eyebrow mb-3 flex w-fit items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span aria-hidden="true" className="eyebrow-line h-px w-10 bg-accent" />
        {eyebrow}
      </motion.p>
      <motion.h2 id={`${id}-title`} className="mb-10 overflow-hidden pb-2 pt-2 text-4xl font-bold tracking-tight sm:text-6xl" initial="hidden" whileInView="show" viewport={{ once: true }}>
        <motion.span className="block" variants={{ hidden: { y: "110%" }, show: { y: 0 } }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <HoverText text={title} />
        </motion.span>
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 70, rotateX: 12, transformPerspective: 1200 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
}
