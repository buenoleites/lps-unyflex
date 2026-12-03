import { ImageResponse } from "next/og";
import { TITULO, imersaoExecutivaContent } from "./content";

export const dynamic = "force-static";
export const alt = `${TITULO} · in company, 100% ao vivo · 22 horas · turma exclusiva`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* A ImageResponse não lê CSS — os valores espelham os tokens do lp3.css
   (--bg-0 #0a0e14, --accent #00AEEF, --accent-ink #0a0e14). Textos: os da
   página institucional (hero). */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0a0e14",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          color: "#f7f5f0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            background: "#00AEEF",
            color: "#0a0e14",
            fontSize: "18px",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "8px 18px",
            borderRadius: "999px",
            marginBottom: "32px",
          }}
        >
          {imersaoExecutivaContent.hero.badge}
        </div>
        <div style={{ fontSize: "72px", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-1px" }}>{TITULO}</div>
        <div style={{ fontSize: "28px", color: "rgba(247,245,240,0.8)", marginTop: "20px", maxWidth: "1000px" }}>
          Uma turma exclusiva do seu órgão.
        </div>
        <div style={{ fontSize: "22px", fontWeight: 600, marginTop: "40px" }}>
          In company · 100% ao vivo · 22 horas · Turma exclusiva · 1 CNPJ
        </div>
      </div>
    ),
    { ...size }
  );
}
