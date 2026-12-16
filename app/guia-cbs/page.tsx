"use client";
import { useEffect } from "react";
import { trackEvent } from "@/lib/lp/meta";
import { captureTracking } from "@/lib/lp/utm";
import { captureCampaign } from "@/lib/lp3/campaign";
import Footer from "../imersao-executiva/Footer";
import { useReveal } from "../imersao-executiva/parts";
import { Audience, Faq, Points } from "../imersao-executiva/Sections";
import { guiaCbsContent as content, TITULO } from "./content";
import Form from "./Form";
import Hero from "./Hero";

/* Guia gratuito "CBS nos contratos da prefeitura" (10/12/2026). Ordem: topo
   → o que tem no guia → base (fontes) → para quem → formulário → perguntas
   → rodapé. Todo botão leva a #inscricao. */
export default function GuiaCbsPage() {
  useReveal();

  useEffect(() => {
    captureTracking();
    captureCampaign();
    trackEvent("PageView");
  }, []);

  return (
    <div className="lx27-page">
      <main id="conteudo-principal">
        <Hero content={content.hero} />
        <Points content={content.inside} />
        <Points content={content.trust} />
        <Audience content={content.audience} />
        <Form content={content.form} />
        <Faq content={content.faq} />
      </main>
      <Footer content={content.footer} wordmark={TITULO} />
    </div>
  );
}
