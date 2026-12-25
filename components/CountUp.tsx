"use client";

import { animate, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/** Counts up to a number on load. Text such as "Web + Mobile" is shown as it is. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const match = value.match(/^(\d+)(\D*)$/);
    if (!match || reduced) return;
    const controls = animate(0, Number(match[1]), {
      duration: 1.6,
      delay: 0.4,
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = `${Math.round(n)}${match[2]}`;
      },
    });
    return () => controls.stop();
  }, [value, reduced]);

  return <span ref={ref}>{value}</span>;
}
