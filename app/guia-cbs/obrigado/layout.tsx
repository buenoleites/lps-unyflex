import type { Metadata } from "next";
import Script from "next/script";

/* Obrigado do guia: herda o layout de /guia-cbs (theme.css, .lx27). O Lead
   dispara AQUI, no carregamento, e só quem respondeu "Sim" chega aqui.
   id diferente do layout pai: next/script descartaria um id repetido. */

export const metadata: Metadata = {
  title: "Seu guia está pronto | Unyflex",
  robots: { index: false, follow: false },
};

export default function GuiaCbsObrigadoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Script id="meta-pixel-guia-cbs-obrigado" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
        document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '1168799437651546');
        fbq('track', 'Lead');
      `}</Script>
      {children}
    </>
  );
}
