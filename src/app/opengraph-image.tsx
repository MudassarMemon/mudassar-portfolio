import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = `${profile.name}. ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [display, mono] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff")),
    readFile(join(process.cwd(), "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b1f3a",
          backgroundImage:
            "linear-gradient(rgba(207, 224, 245, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(207, 224, 245, 0.07) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          color: "#eaf2fd",
          padding: "72px",
          fontFamily: "Space Grotesk",
        }}
      >
        <div
          style={{
            display: "flex",
            fontFamily: "IBM Plex Mono",
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: 4,
            color: "#ffd34d",
          }}
        >
          SHEET 00 / OVERVIEW
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: -2 }}>
            {profile.name}
          </div>
          <div style={{ marginTop: 28, maxWidth: 980, fontSize: 42, fontWeight: 700, lineHeight: 1.2 }}>
            {profile.headline}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "IBM Plex Mono",
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: 2,
            color: "#9db6d6",
          }}
        >
          {profile.titleBlock.find(([key]) => key === "BASE")?.[1]}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: display, weight: 700, style: "normal" },
        { name: "IBM Plex Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
