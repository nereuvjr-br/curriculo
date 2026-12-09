import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

type CardProps = { eyebrow: string; title: string; subtitle: string; footer: string };

/** Shared 1200×630 share card used by the /og routes. */
export function renderCard({ eyebrow, title, subtitle, footer }: CardProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0b1324",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 16,
              background: "#ffffff",
              color: "#0b1324",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            NJ
          </div>
          <div style={{ display: "flex", color: "#93c5fd", fontSize: 26, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>
            {eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: title.length > 28 ? 62 : 78, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 24, color: "#cbd5e1", fontSize: 32, lineHeight: 1.35, maxWidth: 1000 }}>
            {subtitle}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #1e293b", paddingTop: 28, color: "#94a3b8", fontSize: 24 }}>
          <div style={{ display: "flex" }}>{footer}</div>
          <div style={{ display: "flex", color: "#60a5fa", fontWeight: 600 }}>nereujr.com.br</div>
        </div>
      </div>
    ),
    ogSize,
  );
}

export function clip(text: string, max: number) {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}
