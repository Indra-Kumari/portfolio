import { ImageResponse } from "next/og";
import { getContent } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Portfolio preview";
export const revalidate = 60;

export default async function OpenGraphImage() {
  const { name, tagline } = await getContent();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, color: "#ededed", background: "radial-gradient(circle at 80% 20%, #0c4a6e, #05080f 55%)" }}>
        <div style={{ fontSize: 110, fontWeight: 700 }}>{name}</div>
        <div style={{ fontSize: 40, color: "#67e8f9", marginTop: 20 }}>{tagline}</div>
      </div>
    ),
    size,
  );
}
