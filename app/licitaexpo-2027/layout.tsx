import type { Metadata } from "next";
import Script from "next/script";
import "../lp3.css";
import "./theme.css";
import { DESCRICAO, SLUG, TITULO, licitaexpo2027Content } from "./content";

/* LicitaExpo 2027 — seminário presencial em Curitiba, 13 a 16/04/2027.
   Template lp3 com o ciano de Licitações (theme.css). */

const PAGE_TITLE = `${TITULO} | Unyflex`;
const PAGE_URL = `https://mkt.unyflex.com.br/${SLUG}`;

export const metadata: Metadata = {
  // O root layout embute /licitacao no metadataBase; aqui a base é a origem.
  metadataBase: new URL("https://mkt.unyflex.com.br"),
  title: PAGE_TITLE,
  description: DESCRICAO,
  // Substitui as keywords da LP de licitação herdadas do root.
  keywords: [TITULO, "LicitaExpo"],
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

// O root layout injeta um EducationEvent de outra LP (dívida conhecida); este
// schema é o que descreve o LicitaExpo 2027.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationEvent",
  name: TITULO,
  description: DESCRICAO,
  url: PAGE_URL,
  startDate: "2027-04-13",
  endDate: "2027-04-16",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: "Curitiba",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Curitiba",
      addressRegion: "PR",
      addressCountry: "BR",
    },
  },
  offers: licitaexpo2027Content.lots.items.map((lot) => ({
    "@type": "Offer",
    name: lot.name,
    price: lot.priceValue,
    priceCurrency: "BRL",
    ...(lot.validFrom ? { validFrom: lot.validFrom } : {}),
    ...(lot.endsAt ? { validThrough: lot.endsAt } : {}),
    url: PAGE_URL,
  })),
  organizer: { "@type": "Organization", name: "Unyflex", url: "https://unyflex.com.br" },
};

export default function Licitaexpo2027Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* O hero é background-image em CSS; o preload derruba o LCP mobile. */}
      <link rel="preload" as="image" href={`/${SLUG}/hero-nov26.jpg`} fetchPriority="high" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* id único por rota: next/script deduplica silenciosamente por id (o /obrigado usa "meta-pixel"). */}
      <Script id="meta-pixel-licitaexpo-2027" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
        document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '1168799437651546');
      `}</Script>
      {/* .lplx27-theme: cor e estilos desta rota (theme.css) valem só sob este wrapper. */}
      <div className="lplx27-theme">{children}</div>
    </>
  );
}
