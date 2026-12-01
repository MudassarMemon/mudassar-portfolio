import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = `${profile.name}. ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GRID = 48;

export default function OpenGraphImage() {
  const vertical = [];
  for (let x = 0; x <= size.width; x += GRID) {
    vertical.push(
      <div
        key={`v${x}`}
        style={{
          position: "absolute",
          left: x,
          top: 0,
          width: 1,
          height: size.height,
          background: "rgba(207, 224, 245, 0.14)",
        }}
      />,
    );
  }
  const horizontal = [];
  for (let y = 0; y <= size.height; y += GRID) {
    horizontal.push(
      <div
        key={`h${y}`}
        style={{
          position: "absolute",
          top: y,
          left: 0,
          width: size.width,
          height: 1,
          background: "rgba(207, 224, 245, 0.14)",
        }}
      />,
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b1f3a",
          color: "#eaf2fd",
          padding: "68px 76px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: size.width,
            height: size.height,
            display: "flex",
          }}
        >
          {vertical}
          {horizontal}
        </div>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 10,
            height: size.height,
            background: "#ffd34d",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#9db6d6",
          }}
        >
          Sheet 00 / Overview
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -1.5 }}>{profile.name}</div>
          <div style={{ marginTop: 28, fontSize: 40, lineHeight: 1.25, maxWidth: 980 }}>
            {profile.headline}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#9db6d6",
          }}
        >
          <div>New York, NY</div>
          <div style={{ color: "#ffd34d" }}>Full-stack · SDET · FDE</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
