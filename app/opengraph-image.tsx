import { ImageResponse } from "next/og";
import { site, hero } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.role}`;

// Default social share card.
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0f1216",
        color: "#e8eaed",
        padding: "72px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 64,
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#46c3a8",
            color: "#07120f",
            fontSize: 34,
            fontWeight: 700,
            borderRadius: 14,
          }}
        >
          MG
        </div>
        <div style={{ fontSize: 28, color: "#99a1ad" }}>
          {`${site.name}, ${site.role}`}
        </div>
      </div>

      <div
        style={{
          fontSize: 60,
          lineHeight: 1.1,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          maxWidth: 980,
        }}
      >
        {hero.headline}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            width: 40,
            height: 6,
            background: "#46c3a8",
            borderRadius: 999,
          }}
        />
        <div style={{ fontSize: 26, color: "#99a1ad" }}>{site.domain}</div>
      </div>
    </div>,
    size,
  );
}
