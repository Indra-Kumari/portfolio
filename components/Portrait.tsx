"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTilt } from "./useTilt";

const chips = [
  { label: "React", position: "left-0 top-[18%]", delay: 0 },
  { label: "Next.js", position: "right-0 top-[10%]", delay: 1.2 },
  { label: "TypeScript", position: "right-0 top-[56%]", delay: 0.6 },
  { label: "React Native", position: "left-0 top-[66%]", delay: 1.8 },
];

/** Hero visual. Set NEXT_PUBLIC_SPLINE_URL to show a Spline 3D scene instead. */
export default function Portrait({ photo, name }: { photo: string; name: string }) {
  const tilt = useTilt(18);
  const spline = process.env.NEXT_PUBLIC_SPLINE_URL;

  return (
    <motion.div
      className="relative mx-auto aspect-[4/5] w-full max-w-md [transform-style:preserve-3d]"
      style={tilt.style}
      {...tilt.handlers}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Orbit rings around the card */}
      {!spline && [0, 1].map((ring) => (
        <div key={ring} aria-hidden="true" className={`orbit ${ring ? "orbit-reverse" : ""}`}>
          <span />
        </div>
      ))}
      <div className="halo absolute inset-x-6 bottom-0 top-6">
        <div className="relative h-full w-full overflow-hidden rounded-[2.4rem] bg-[radial-gradient(circle_at_50%_30%,#1d4ed8,#0b1a38_55%,#070b16)]">
          {spline ? (
            <iframe src={spline} title="Interactive 3D scene" loading="lazy" className="h-full w-full border-0" />
          ) : (
            <>
              <div aria-hidden="true" className="grid-bg absolute inset-0" />
              <Image src={photo} alt={`Portrait of ${name}`} fill preload sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover object-bottom pt-8" />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background/90 to-transparent" />
            </>
          )}
        </div>
      </div>
      {chips.map((chip) => (
        <motion.span
          key={chip.label}
          aria-hidden="true"
          className={`absolute ${chip.position} rounded-full border border-white/15 [translate:0_0_60px] bg-background/70 px-4 py-2 text-sm font-semibold shadow-[0_8px_30px_-6px_#22d3ee] backdrop-blur-md`}
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 5, delay: chip.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          {chip.label}
        </motion.span>
      ))}
    </motion.div>
  );
}
