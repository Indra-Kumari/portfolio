import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import Providers from "@/components/Providers";
import { getContent } from "@/lib/content";
import { site } from "@/lib/site";
import "./globals.css";

const font = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
export async function generateMetadata(): Promise<Metadata> {
  const { name, role, tagline } = await getContent();
  const title = `${name} — ${role}`;

  return {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${name}` },
  description: tagline,
  alternates: { canonical: "/" },
  openGraph: { title, description: tagline, type: "website", url: "/", siteName: name },
  twitter: { card: "summary_large_image", title, description: tagline },
  };
}

export const viewport: Viewport = { themeColor: "#05080f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
