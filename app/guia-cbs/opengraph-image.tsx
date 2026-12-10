import { ImageResponse } from "next/og";
import { TITULO } from "./content";

export const dynamic = "force-static";
export const alt = `${TITULO} · guia gratuito para servidores municipais`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Imagem de compartilhamento: tokens da identidade v2 (navy #0b1a2b, ciano
   #00aeef / #5fd0ff). A ImageResponse não lê CSS. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0b1a2b",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            background: "#00aeef",
            color: "#03131c",
            fontSize: "20px",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "8px 18px",
            borderRadius: "999px",
            marginBottom: "32px",
          }}
        >
          Guia gratuito · Reforma tributária
        </div>
        <div style={{ display: "flex", fontSize: "76px", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-1px" }}>
          CBS nos contratos
        </div>
        <div style={{ display: "flex", fontSize: "76px", fontWeight: 800, lineHeight: 1.05, color: "#5fd0ff" }}>
          da prefeitura
        </div>
        <div style={{ display: "flex", fontSize: "28px", color: "#dde5ec", marginTop: "28px" }}>
          Reequilíbrio, revisão de ofício, cálculos e modelos prontos para 2027
        </div>
      </div>
    ),
    { ...size }
  );
}
