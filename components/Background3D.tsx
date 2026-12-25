"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number };
const DEPTH = 1000;

/** Flying through a 3D particle field: nearby points link up, the view follows the mouse, scrolling adds speed. */
export default function Background3D() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0, height = 0, frame = 0, boost = 0, lastScroll = window.scrollY;
    let stars: Star[] = [];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const spawn = (z = Math.random() * DEPTH): Star => ({ x: (Math.random() - 0.5) * width * 2, y: (Math.random() - 0.5) * height * 2, z: z || 1 });

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      stars = Array.from({ length: Math.min(170, Math.round(width / 8)) }, () => spawn());
      if (still) draw();
    }

    function draw() {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      boost *= 0.92;
      ctx.clearRect(0, 0, width, height);
      const near: { x: number; y: number }[] = [];

      stars.forEach((star, i) => {
        if (!still) star.z -= 0.6 + boost;
        if (star.z <= 1) stars[i] = star = spawn(DEPTH);
        const scale = 420 / (star.z + 80);
        const x = width / 2 + (star.x - mouse.x * (DEPTH - star.z) * 0.25) * scale * 0.5;
        const y = height / 2 + (star.y - mouse.y * (DEPTH - star.z) * 0.25) * scale * 0.5;
        if (x < 0 || x > width || y < 0 || y > height) return;
        const alpha = Math.max(0, 1 - star.z / DEPTH);
        ctx.fillStyle = `rgba(103, 232, 249, ${alpha * 0.8})`;
        ctx.beginPath();
        ctx.arc(x, y, Math.min(2.6, scale * 0.6), 0, Math.PI * 2);
        ctx.fill();
        if (star.z < DEPTH * 0.6) near.push({ x, y });
      });

      for (let i = 0; i < near.length; i++) {
        for (let j = i + 1; j < near.length; j++) {
          const distance = Math.hypot(near[i].x - near[j].x, near[i].y - near[j].y);
          if (distance > 120) continue;
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - distance / 120) * 0.22})`;
          ctx.beginPath();
          ctx.moveTo(near[i].x, near[i].y);
          ctx.lineTo(near[j].x, near[j].y);
          ctx.stroke();
        }
      }
      if (!still) frame = requestAnimationFrame(draw);
    }

    const move = (event: PointerEvent) => {
      mouse.tx = event.clientX / width - 0.5;
      mouse.ty = event.clientY / height - 0.5;
    };
    const scroll = () => {
      boost = Math.min(9, boost + Math.abs(window.scrollY - lastScroll) * 0.03);
      lastScroll = window.scrollY;
    };

    resize();
    if (!still) draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 h-full w-full" />;
}
