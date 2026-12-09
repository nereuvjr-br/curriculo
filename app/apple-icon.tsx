import { ImageResponse } from "next/og";
import { logoMarkSvg, svgDataUri } from "./logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS applies its own rounded mask, so the tile background is a full square here. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0B1120" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={svgDataUri(logoMarkSvg)} width={144} height={108} alt="" />
      </div>
    ),
    size,
  );
}
