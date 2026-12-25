"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export default function Navbar({ name }: { name: string }) {
  const [active, setActive] = useState("");

  // Highlight the link for whichever section is crossing the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting) setActive(id);
          else setActive((current) => (current === id ? "" : current));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/60 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 py-3 sm:flex-row sm:justify-between">
        <Link href="/" className="text-lg font-bold">{name}</Link>
        <ul className="flex gap-1 text-sm">
          {site.nav.map((item) => {
            const current = item.href === `/#${active}`;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={current ? "location" : undefined}
                  className={`inline-block rounded-full px-3 py-1.5 transition-colors hover:text-foreground ${current ? "bg-accent/20 text-foreground" : "text-gray-400"}`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
