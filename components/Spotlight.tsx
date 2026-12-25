"use client";

import { useEffect } from "react";

/** One listener for the whole page: tells the hovered .spotlight element where the pointer is. */
export default function Spotlight() {
  useEffect(() => {
    function move(event: PointerEvent) {
      const card = (event.target as Element).closest<HTMLElement>(".spotlight");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - box.left}px`);
      card.style.setProperty("--y", `${event.clientY - box.top}px`);
    }
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return null;
}
