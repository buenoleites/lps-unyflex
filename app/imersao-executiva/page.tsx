"use client";
import { useEffect, useState } from "react";
import About from "@/components/lp3/About";
import Audience from "@/components/lp3/Audience";
import Faq from "@/components/lp3/Faq";
import Footer from "@/components/lp3/Footer";
import Form from "@/components/lp3/Form";
import Hero from "@/components/lp3/Hero";
import Highlight from "@/components/lp3/Highlight";
import Modules from "@/components/lp3/Modules";
import Nav from "@/components/lp3/Nav";
import Outcomes from "@/components/lp3/Outcomes";
import Plans from "@/components/lp3/Plans";
import Speakers from "@/components/lp3/Speakers";
import StickyCta from "@/components/lp3/StickyCta";
import { trackEvent } from "@/lib/lp/meta";
import { captureTracking } from "@/lib/lp/utm";
import { captureCampaign } from "@/lib/lp3/campaign";
import { imersaoExecutivaContent as content } from "./content";

/* Ordem da página institucional (unyflex.com.br/imersao-executiva): topo → por
   que agora → o que é → os quatro momentos → trilhas → na prática → o que o
   órgão recebe → corpo docente → investimento → para quem é → proposta (a
   chamada final da página vira o formulário) → perguntas → rodapé. */
export default function ImersaoExecutivaPage() {
  const [plano, setPlano] = useState("");

  useEffect(() => {
    captureTracking();
    captureCampaign();
    trackEvent("PageView");
  }, []);

  return (
    <div className="lp3-root">
      <Nav content={content.nav} />
      <main id="conteudo-principal">
        <Hero content={content.hero} />
        {content.problem ? <Outcomes content={content.problem} /> : null}
        {content.about ? <About content={content.about} /> : null}
        <Modules content={content.modules} />
        {content.procurement ? <Outcomes content={content.procurement} /> : null}
        {content.highlight ? <Highlight content={content.highlight} /> : null}
        {content.outcomes ? <Outcomes content={content.outcomes} /> : null}
        {content.speakers ? <Speakers content={content.speakers} /> : null}
        <Plans content={content.plans} onSelectPlan={setPlano} />
        {content.audience ? <Audience content={content.audience} /> : null}
        <Form content={content.form} plano={plano} onPlanoChange={setPlano} />
        {content.faq ? <Faq content={content.faq} /> : null}
      </main>
      <Footer content={content.footer} />
      <StickyCta content={content.stickyCta} />
    </div>
  );
}
