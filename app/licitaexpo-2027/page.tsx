"use client";
import { useEffect, useState } from "react";
import { useCurrentLot } from "@/lib/lp/lots";
import { trackEvent } from "@/lib/lp/meta";
import { handleAnchorClick } from "@/lib/lp/scroll";
import { captureTracking } from "@/lib/lp/utm";
import { captureCampaign } from "@/lib/lp3/campaign";
import { FAIXAS, LEGENDA_FAIXA, licitaexpo2027Content as content } from "./content";
import Footer from "./Footer";
import Form from "./Form";
import Hero from "./Hero";
import Lots from "./Lots";
import { PhotoBand, shortDate, useReveal } from "./parts";
import { Agenda, Audience, Challenge, Faq, Numbers, Procurement } from "./Sections";
import Speakers from "./Speakers";

/* LicitaExpo 2027 — v2 (layout editorial, 02/12/2026). Componentes próprios da
   rota, sem components/lp3. Ordem da v1: topo → números → para quem → desafio
   → programação → professores → como contratar → investimento → perguntas →
   proposta → rodapé. Preço SÓ em #investimento. */

export default function Licitaexpo2027Page() {
  const current = useCurrentLot(content.lots.items);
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

  // "1º lote até 30/12" (pedido do Paulo): sem preço. No lote sem prazo (valor
  // padrão, desde 31/01/2027), "Inscrições abertas".
  const lot = content.lots.items[current];
  const lotCall = lot.endsAt ? `${lot.name} até ${shortDate(lot.period)}` : "Inscrições abertas";

  return (
    <div className="lx27-page">
      {/* O skip-link do root layout aponta para #conteudo-principal. */}
      <main id="conteudo-principal">
        <Hero
          content={content.hero}
          topLogo={{ src: content.nav.logoSrc, alt: content.nav.logoAlt }}
          lotCall={lotCall}
        />
        <Numbers content={content.numbers} />
        <Audience content={content.audience} />
        <Challenge content={content.challenge} />
        <Agenda content={content.modules} />
        <PhotoBand photos={FAIXAS.sala} caption={LEGENDA_FAIXA} tone="navy" />
        <Speakers content={content.speakers} />
        <Procurement content={content.procurement} />
        <Lots content={content.lots} current={current} />
        <PhotoBand photos={FAIXAS.evento} caption={LEGENDA_FAIXA} tone="paper" />
        <Faq content={content.faq} />
        <Form content={content.form} />
      </main>
      <Footer content={content.footer} wordmark="LicitaExpo" />

      <div
        className={`lx27-bar${showBar ? " is-shown" : ""}${overFooter ? " is-over-footer" : ""}`}
        aria-hidden={!showBar}
      >
        <p>
          <strong>{content.stickyCta.priceAnchor}</strong>
          <span>{content.hero.place}</span>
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
