import { ImageResponse } from "next/og";
import { logoTileSvg, svgDataUri } from "./logo";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <img src={svgDataUri(logoTileSvg)} width={512} height={512} alt="" />,
    size,
  );
}
