"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type Props = { href: string; variant?: "primary" | "ghost"; children: React.ReactNode };

/** Button that leans towards the pointer. */
export default function ButtonLink({ href, variant = "primary", children }: Props) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 14 });
  const springY = useSpring(y, { stiffness: 200, damping: 14 });

  return (
    <motion.a
      href={href}
      className={`btn btn-${variant} ${variant === "primary" ? "shine" : ""}`}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - box.left - box.width / 2) * 0.25);
        y.set((e.clientY - box.top - box.height / 2) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}
