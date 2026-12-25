import type { SiteContent } from "@/lib/site-content";

export default function Footer({ content }: { content: SiteContent }) {
  return (
    <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-gray-400">
      © {new Date().getFullYear()} {content.name}
    </footer>
  );
}
