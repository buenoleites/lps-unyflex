import { ImageResponse } from "next/og";
import { DATAS, TITULO } from "./content";

export const dynamic = "force-static";
export const alt = `${TITULO} · seminário presencial em Curitiba · ${DATAS}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* A ImageResponse não lê CSS — os valores espelham os tokens do lp3.css
   (--bg-0 #0a0e14) e do theme.css da rota (--accent #4EABE9, --accent-ink #061a27). */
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
            background: "#4EABE9",
            color: "#061a27",
            fontSize: "22px",
            fontWeight: 700,
            padding: "8px 20px",
            borderRadius: "999px",
            marginBottom: "36px",
          }}
        >
          Seminário presencial em Curitiba
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "104px",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-2px",
            marginBottom: "32px",
          }}
        >
          {TITULO}
        </div>
        <div style={{ display: "flex", fontSize: "40px", fontWeight: 700, color: "#4EABE9" }}>{DATAS}</div>
      </div>
    ),
    { ...size }
  );
}
