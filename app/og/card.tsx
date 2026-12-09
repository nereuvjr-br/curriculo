import { ImageResponse } from "next/og";
import { brand, logoMarkSvg, svgDataUri, withColor, wordmarkSvg } from "../logo";

export const ogSize = { width: 1200, height: 630 };

type CardProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  footer: string;
  /** Show the "NEREU JR." wordmark instead of the title text (used for the person card). */
  wordmark?: boolean;
};

/**
 * Shared 1200×630 share card used by the /og routes.
 * Everything important is centered: WhatsApp and other apps crop the preview to a centered
 * square (≈630×630), so the logo and title must survive that crop.
 */
export function renderCard({ eyebrow, title, subtitle, footer, wordmark = false }: CardProps) {
  const titleSize = title.length > 30 ? 54 : title.length > 20 ? 64 : 74;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px 80px",
          background: brand.navy,
          color: "#ffffff",
          textAlign: "center",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={svgDataUri(logoMarkSvg)} width={232} height={174} alt="" />
        <div style={{ display: "flex", marginTop: 26, color: brand.cyan, fontSize: 21, letterSpacing: 4, textTransform: "uppercase" }}>
          {eyebrow}
        </div>
        {wordmark ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={svgDataUri(withColor(wordmarkSvg, "#FFFFFF"))} width={560} height={78} alt={title} style={{ marginTop: 22 }} />
        ) : (
          <div style={{ display: "flex", marginTop: 12, fontSize: titleSize, letterSpacing: -1.5, lineHeight: 1.08, maxWidth: 1040, justifyContent: "center" }}>
            {title}
          </div>
        )}
        <div style={{ display: "flex", marginTop: 16, color: "#cbd5e1", fontSize: 27, lineHeight: 1.35, maxWidth: 940, justifyContent: "center" }}>
          {subtitle}
        </div>
        <div style={{ display: "flex", marginTop: 28, color: "#64748b", fontSize: 21 }}>
          {footer} · <span style={{ color: brand.cyan, marginLeft: 8 }}>nereujr.com.br</span>
        </div>
      </div>
    ),
    ogSize,
  );
}

export function clip(text: string, max: number) {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}
