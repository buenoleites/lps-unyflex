"use client";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/lp/meta";
import { anoEmBrasilia, useNoRelogio } from "@/lib/lp/relogio";
import { handleAnchorClick } from "@/lib/lp/scroll";
import { captureTracking } from "@/lib/lp/utm";
import { captureCampaign } from "@/lib/lp3/campaign";
import { FIM_DO_DESCONTO, TITULO, conteudoNaData } from "./content";
import Footer from "./Footer";
import Form from "./Form";
import Hero from "./Hero";
import Investment from "./Investment";
import { useReveal } from "./parts";
import { About, Audience, Faq, Gallery, Moments, Points } from "./Sections";
import Speakers from "./Speakers";

/* Imersão Executiva no layout da /licitaexpo-2027 v2 (08/12/2026). Ordem da
   página institucional, a mesma da versão lp3: topo → por que agora → o que é
   → por que a Imersão → nossas turmas (09/12) → os quatro momentos → trilhas → na prática → o que o órgão recebe → corpo
   docente → investimento → para quem é → proposta (formulário) → perguntas →
   rodapé. Todo botão leva a #inscricao (ou a #investimento), nunca ao
   WhatsApp. */

export default function ImersaoExecutivaPage() {
  const comDesconto = useNoRelogio((ms) => ms < Date.parse(FIM_DO_DESCONTO));
  const ano = useNoRelogio(anoEmBrasilia);
  const content = conteudoNaData(comDesconto, ano);
  const [showBar, setShowBar] = useState(false);
  const [overFooter, setOverFooter] = useState(false);
  useReveal();

  useEffect(() => {
    captureTracking();
    captureCampaign();
    trackEvent("PageView");
  }, []);

  // Barra do celular e botão fixo do computador: aparecem depois do hero e
  // somem sobre o formulário. No computador, somem também sobre o rodapé.
  useEffect(() => {
    const hero = document.getElementById("topo");
    const form = document.getElementById("inscricao");
    if (!hero || !form) return;
    const seen = { hero: true, form: false };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === hero) seen.hero = e.isIntersecting;
        if (e.target === form) seen.form = e.isIntersecting;
      });
      setShowBar(!seen.hero && !seen.form);
    });
    io.observe(hero);
    io.observe(form);
    const footer = document.querySelector(".lx27-footer");
    const footerIo = new IntersectionObserver(([e]) => setOverFooter(e.isIntersecting));
    if (footer) footerIo.observe(footer);
    return () => {
      io.disconnect();
      footerIo.disconnect();
    };
  }, []);

  return (
    <div className="lx27-page">
      {/* O skip-link do root layout aponta para #conteudo-principal. */}
      <main id="conteudo-principal">
        <Hero content={content.hero} topLogo={{ src: content.nav.logoSrc, alt: content.nav.logoAlt }} />
        <Points content={content.problem} />
        <About content={content.about} />
        <Points content={content.why} />
        <Gallery content={content.gallery} />
        <Moments content={content.modules} />
        <Points content={content.procurement} />
        <Points content={content.highlight} />
        <Points content={content.outcomes} />
        <Speakers content={content.speakers} />
        <Investment content={content.plans} />
        <Audience content={content.audience} />
        <Form content={content.form} />
        <Faq content={content.faq} />
      </main>
      <Footer content={content.footer} wordmark={TITULO} />

      <div
        className={`lx27-bar${showBar ? " is-shown" : ""}${overFooter ? " is-over-footer" : ""}`}
        aria-hidden={!showBar}
      >
        <p>
          <strong>{content.stickyCta.priceAnchor}</strong>
          <span>{content.stickyCta.sub}</span>
        </p>
        <a
          className="lx27-btn lx27-btn--cyan lx27-btn--sm"
          href={content.stickyCta.href}
          onClick={handleAnchorClick}
          tabIndex={showBar ? undefined : -1}
        >
          {content.stickyCta.label}
        </a>
      </div>
    </div>
  );
}
