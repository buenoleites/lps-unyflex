import type { Metadata } from "next";
import Script from "next/script";
import "../imersao-executiva/theme.css";
import "./guia.css";
import { DESCRICAO, SLUG, TITULO, guiaCbsContent } from "./content";

/* Guia gratuito "CBS nos contratos da prefeitura" (rota /guia-cbs, 10/12/2026).
   Visual da identidade v2: reaproveita o theme.css da /imersao-executiva
   (escopo .lx27, que é cópia do da /licitaexpo-2027) e acrescenta guia.css. */

const PAGE_TITLE = `${TITULO} | Unyflex`;

export const metadata: Metadata = {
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
  twitter: { card: "summary_large_image", title: PAGE_TITLE, description: DESCRICAO },
};

/* Movimento ao rolar (o mesmo da /imersao-executiva). */
const MOTION_BOOT = `(function(){try{var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches||/[?&]print\\b/.test(location.search))return;d.classList.add("lx27-motion");setTimeout(function(){if(!d.hasAttribute("data-reveal-ready"))d.classList.remove("lx27-motion")},3000)}catch(e){}})();`;

export default function GuiaCbsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preload" as="image" href={guiaCbsContent.hero.cover.src} fetchPriority="high" />
      <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      {/* id único por rota: next/script deduplica por id. O /guia-cbs/obrigado
          usa outro id (meta-pixel-guia-cbs-obrigado) para o Lead disparar. */}
      <Script id="meta-pixel-guia-cbs" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
        document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '1168799437651546');
      `}</Script>
      <div className="lx27">{children}</div>
    </>
  );
}
