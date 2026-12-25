"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** A thin ring that follows the pointer and opens up over things you can click. */
export default function CursorRing() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });
  const [state, setState] = useState({ visible: false, active: false, pressed: false });

  useEffect(() => {
    // Mouse users only, and not for people who prefer reduced motion.
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
      const active = Boolean((event.target as Element).closest("a, button, input, textarea, label"));
      setState((s) => (s.visible && s.active === active ? s : { ...s, visible: true, active }));
    };
    const press = (pressed: boolean) => () => setState((s) => ({ ...s, pressed }));
    const down = press(true);
    const up = press(false);
    const leave = () => setState((s) => ({ ...s, visible: false }));

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  const size = (state.active ? 48 : 32) * (state.pressed ? 0.8 : 1);

  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-50" style={{ x: springX, y: springY }}>
      <div
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,opacity,background-color,border-color] duration-200 ${state.active ? "border-accent bg-accent/10" : "border-white/40"}`}
        style={{ width: size, height: size, opacity: state.visible ? 1 : 0 }}
      />
    </motion.div>
  );
}
