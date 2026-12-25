"use client";

import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent } from "react";

/** 3D tilt towards the mouse. Spread `handlers` and `style` on a motion element. */
export function useTilt(max = 8) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(y, { stiffness: 150, damping: 18 });

  return {
    style: { rotateX, rotateY, transformPerspective: 1000 },
    handlers: {
      onPointerMove(event: PointerEvent<HTMLElement>) {
        if (reduced || event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set(-((event.clientY - box.top) / box.height - 0.5) * max);
        y.set(((event.clientX - box.left) / box.width - 0.5) * max);
      },
      onPointerLeave() {
        x.set(0);
        y.set(0);
      },
    },
  };
}
