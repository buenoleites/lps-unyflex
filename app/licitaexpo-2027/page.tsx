"use client";
import { useEffect } from "react";
import Audience from "@/components/lp3/Audience";
import Faq from "@/components/lp3/Faq";
import Footer from "@/components/lp3/Footer";
import Form from "@/components/lp3/Form";
import Lots from "@/components/lp3/Lots";
import Modules from "@/components/lp3/Modules";
import Nav from "@/components/lp3/Nav";
import Outcomes from "@/components/lp3/Outcomes";
import StickyCta from "@/components/lp3/StickyCta";
import { useCurrentLot } from "@/lib/lp/lots";
import { trackEvent } from "@/lib/lp/meta";
import { captureTracking } from "@/lib/lp/utm";
import { captureCampaign } from "@/lib/lp3/campaign";
import Hero from "./Hero";
import Numbers from "./Numbers";
import Procurement from "./Procurement";
import Speakers from "./Speakers";
import { licitaexpo2027Content as content } from "./content";

/* Ordem (StoryBrand, com a sequência da /patrimonio): topo → números → para
   quem → desafio → programação → professores → como contratar → lotes →
   perguntas → proposta → rodapé. */
export default function Licitaexpo2027Page() {
  const current = useCurrentLot(content.lots.items);

  useEffect(() => {
    captureTracking();
    captureCampaign();
    trackEvent("PageView");
  }, []);

  const sticky =
    current === null
      ? content.stickyCta
      : { ...content.stickyCta, priceAnchor: content.lots.items[current].price };

  return (
    <div
      className="lp3-root"
      style={{ "--nav-symbol": `url("${content.nav.symbolSrc}")` } as React.CSSProperties}
    >
      <Nav content={content.nav} />
      <main id="conteudo-principal">
        <Hero content={content.hero} />
        <Numbers content={content.numbers} />
        {content.audience ? <Audience content={content.audience} /> : null}
        <Outcomes content={content.challenge} />
        <Modules content={content.modules} />
        <Speakers content={content.speakers} />
        <Procurement content={content.procurement} />
        <Lots content={content.lots} current={current} />
        <Faq content={content.faq} />
        <Form content={content.form} />
      </main>
      <Footer content={content.footer} />
      <StickyCta content={sticky} />
    </div>
  );
}
