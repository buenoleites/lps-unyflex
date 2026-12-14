import type { Metadata } from "next";
import Script from "next/script";
import { Relogio } from "@/lib/lp/relogio";
import { AntesDaHidratacao } from "@/lib/lp/virada";
import "./theme.css";
import { DESCRICAO, SLUG, TITULO, licitaexpo2027Content } from "./content";

/* LicitaExpo 2027 — seminário presencial em Curitiba, 13 a 16/04/2027.
   v2: layout editorial próprio da rota (theme.css), sem lp/lp3. Montserrat do
   root layout. */

/** Hora do build: o HTML sai com o lote vigente nesta data. */
const BUILD = Date.now();
const VIRADAS = licitaexpo2027Content.lots.items.flatMap((lot) => lot.endsAt ?? []);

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

/* Movimento ao rolar: liga ANTES do primeiro paint (sem piscar), só sem
   "reduzir movimento" e sem ?print. Se o JS da página não subir em 3 s, desliga
   e mostra tudo (Reveal.tsx marca data-reveal-ready). */
const MOTION_BOOT = `(function(){try{var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches||/[?&]print\\b/.test(location.search))return;d.classList.add("lx27-motion");setTimeout(function(){if(!d.hasAttribute("data-reveal-ready"))d.classList.remove("lx27-motion")},3000)}catch(e){}})();`;

export default function Licitaexpo2027Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* A foto do hero é o maior elemento acima da dobra no desktop. */}
      <link rel="preload" as="image" href={`/${SLUG}/hero-nov26.webp`} fetchPriority="high" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      <AntesDaHidratacao build={BUILD} viradas={VIRADAS} />
      {/* id único por rota: next/script deduplica silenciosamente por id (o /obrigado usa "meta-pixel"). */}
      <Script id="meta-pixel-licitaexpo-2027" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
        document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '1168799437651546');
      `}</Script>
      {/* .lx27: todo o CSS desta rota (theme.css) vale só sob este wrapper. */}
      <div className="lx27">
        <Relogio build={BUILD}>{children}</Relogio>
      </div>
    </>
  );
}
