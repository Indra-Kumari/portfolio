"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export default function RoleRotator({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || roles.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(timer);
  }, [reduced, roles.length]);

  return (
    <p className="mt-4 h-10 text-2xl font-bold sm:text-3xl">
      <span className="sr-only">{roles.join(", ")}</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          aria-hidden="true"
          className="gradient-text inline-block"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.25 }}
        >
          {roles[index % roles.length]}
        </motion.span>
      </AnimatePresence>
    </p>
  );
}
