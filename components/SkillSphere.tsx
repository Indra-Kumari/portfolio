"use client";

import { useEffect, useRef } from "react";

/** Skill names on a rotating 3D globe. Drag to spin. Decorative: the cards below list the same skills. */
export default function SkillSphere({ skills }: { skills: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current!;
    const words = Array.from(box.children) as HTMLElement[];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Fibonacci lattice: spreads points evenly over a sphere.
    const points = words.map((_, i) => {
      const y = 1 - ((i + 0.5) / words.length) * 2;
      const r = Math.sqrt(1 - y * y);
      const angle = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(angle) * r, y, Math.sin(angle) * r];
    });
    let yaw = 0, pitch = -0.2, speed = 0.004, frame = 0, visible = false;
    let drag: { x: number; y: number } | null = null;

    function render() {
      const radius = Math.min(box.clientWidth / 2 - 50, box.clientHeight / 2 - 30);
      points.forEach(([px, py, pz], i) => {
        const x = px * Math.cos(yaw) + pz * Math.sin(yaw);
        const z1 = pz * Math.cos(yaw) - px * Math.sin(yaw);
        const y = py * Math.cos(pitch) - z1 * Math.sin(pitch);
        const z = py * Math.sin(pitch) + z1 * Math.cos(pitch);
        const depth = (z + 1) / 2;
        words[i].style.transform = `translate(-50%, -50%) translate(${x * radius}px, ${y * radius}px) scale(${0.6 + depth * 0.6})`;
        words[i].style.opacity = String(0.2 + depth * 0.8);
        words[i].style.zIndex = String(Math.round(depth * 100));
      });
    }

    function tick() {
      if (!drag) {
        speed += (0.004 - speed) * 0.02;
        yaw += speed;
      }
      render();
      frame = requestAnimationFrame(tick);
    }

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      box.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      speed = (e.clientX - drag.x) * 0.006;
      yaw += speed;
      pitch -= (e.clientY - drag.y) * 0.006;
      drag = { x: e.clientX, y: e.clientY };
      if (still) render();
    };
    const up = () => (drag = null);

    // Only animate while the globe is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      if (visible && !still) frame = requestAnimationFrame(tick);
      else cancelAnimationFrame(frame);
    });
    render();
    observer.observe(box);
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    window.addEventListener("resize", render);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
      window.removeEventListener("resize", render);
    };
  }, [skills]);

  return (
    <div ref={ref} aria-hidden="true" className="relative mx-auto mb-10 h-80 max-w-2xl cursor-grab touch-pan-y select-none bg-[radial-gradient(circle,rgb(34_211_238/0.22),transparent_62%)] active:cursor-grabbing sm:h-[28rem]">
      {skills.map((skill) => (
        <span key={skill} className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full border border-accent/30 bg-background/80 px-2 py-0.5 text-[11px] font-bold opacity-0 sm:px-3 sm:py-1 sm:text-base">
          {skill}
        </span>
      ))}
    </div>
  );
}
