import type { Metadata } from "next";
import Script from "next/script";
import "../lp3.css";
import "./theme.css";
import { DESCRICAO, SLUG, TITULO } from "./content";

/* Imersão Executiva — capacitação in company, 100% online e ao vivo (rota
   /imersao-executiva). Template lp3 com o ciano das LPs de contratos
   (theme.css). Sem JSON-LD de evento: a turma não tem data fixa. */

const PAGE_TITLE = `${TITULO} | Unyflex`;

export const metadata: Metadata = {
  // O root layout embute /licitacao no metadataBase; aqui a base é a origem.
  metadataBase: new URL("https://mkt.unyflex.com.br"),
  title: PAGE_TITLE,
  description: DESCRICAO,
  alternates: { canonical: `/${SLUG}` },
  openGraph: {
    title: PAGE_TITLE,
    description: DESCRICAO,
    url: `/${SLUG}`,
    siteName: "Unyflex",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: DESCRICAO,
  },
};

export default function ImersaoExecutivaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* id único por rota: next/script deduplica silenciosamente por id. */}
      <Script id="meta-pixel-imersao-executiva" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
        document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '1168799437651546');
      `}</Script>
      {/* .lpie-theme: o accent ciano da LP (theme.css) vale só sob este wrapper. */}
      <div className="lpie-theme">{children}</div>
    </>
  );
}
