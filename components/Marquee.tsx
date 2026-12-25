import type { SiteContent } from "@/lib/site-content";

/** Endless tech ticker. Decorative: the same skills are listed in the Skills section. */
export default function Marquee({ content }: { content: SiteContent }) {
  const items = [...new Set(content.skills.flatMap((s) => s.items))].slice(0, 20);
  if (items.length === 0) return null;
  return (
    <div aria-hidden="true" className="marquee overflow-hidden border-y border-white/10 bg-white/[0.02] py-5">
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li key={item} className="flex items-center whitespace-nowrap text-xl font-bold text-gray-500">
                <span className="px-6">{item}</span>
                <span className="text-accent">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
