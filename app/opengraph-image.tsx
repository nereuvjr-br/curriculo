import { ImageResponse } from "next/og";

export const alt = "Nereu Vieira Jr — Especialista em TI, Suporte N3 e Desenvolvedor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, color: "white", background: "linear-gradient(135deg, #020617 0%, #0f172a 55%, #172554 100%)" }}>
      <div style={{ display: "flex", color: "#60a5fa", fontSize: 28, fontWeight: 700, textTransform: "uppercase", letterSpacing: 4 }}>Infraestrutura · Redes · IA</div>
      <div style={{ display: "flex", marginTop: 28, fontSize: 76, fontWeight: 900, letterSpacing: -3 }}>Nereu Vieira Jr.</div>
      <div style={{ display: "flex", marginTop: 20, color: "#cbd5e1", fontSize: 34 }}>Suporte N3 e Desenvolvedor de Soluções</div>
      <div style={{ display: "flex", marginTop: 54, color: "#38bdf8", fontSize: 24 }}>nereujr.com.br</div>
    </div>,
    size,
  );
}
