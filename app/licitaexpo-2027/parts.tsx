"use client";
import { useEffect } from "react";

/* Peças pequenas da v2: cabeçalho de seção, marcador de foto e o observador do
   movimento ao rolar. */

export function SectionHead({
  id,
  eyebrow,
  title,
  lead,
  tone = "light",
}: {
  id: string;
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  tone?: "light" | "dark";
}) {
  return (
    <header className={`lx27-head lx27-head--${tone}`}>
      {eyebrow ? (
        <p className="lx27-kicker">
          <span>{eyebrow}</span>
        </p>
      ) : null}
      <div className="lx27-head__row">
        <h2 id={id} className="lx27-h2" data-reveal>
          {title}
        </h2>
        {lead ? <p className="lx27-lead">{lead}</p> : null}
      </div>
    </header>
  );
}

/** Foto do evento, ou o lugar dela quando não há `photo` (um professor sem
 *  `photoSrc`, por exemplo). Sem foto, o bloco é decorativo para leitores de tela. */
export function PhotoSlot({
  photo,
  kind = "event",
  className = "",
}: {
  photo?: { src: string; alt: string; position: string };
  kind?: "event" | "face";
  className?: string;
}) {
  return (
    <div className={`lx27-slot lx27-slot--${kind} ${className}`} aria-hidden={photo ? undefined : true}>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} loading="lazy" />
      ) : null}
    </div>
  );
}

/** Faixa de fotos de ponta a ponta. Some abaixo de 800px (theme.css); como as
 *  imagens são lazy, o celular nem as baixa. */
export function PhotoBand({
  photos,
  caption,
  tone,
}: {
  photos: { src: string; alt: string; position: string }[];
  caption: string;
  tone: "navy" | "paper";
}) {
  return (
    <figure className={`lx27-band lx27-band--${tone}`}>
      <div className="lx27-band__grid" data-n={photos.length}>
        {photos.map((p) => (
          <PhotoSlot key={p.src} photo={p} />
        ))}
      </div>
      <figcaption className="lx27-wrap">{caption}</figcaption>
    </figure>
  );
}

/** Liga o IntersectionObserver dos [data-reveal]. A classe lx27-motion vem do
 *  script do layout (antes do paint) e só existe sem "reduzir movimento". */
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-reveal-ready", "");
    if (!root.classList.contains("lx27-motion")) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Siglas com hífen (NFS-e, NF-e) não quebram no hífen: o texto fica igual,
 *  só ganha um span que não quebra linha. */
export function keepTogether(text: string): React.ReactNode {
  const parts = text.split(/(NFS?-e)/);
  if (parts.length === 1) return text;
  return parts.map((p, i) =>
    i % 2 ? (
      <span key={i} className="lx27-nowrap">
        {p}
      </span>
    ) : (
      p
    ),
  );
}

/** "Até 30/12/2026" → "30/12". */
export function shortDate(period: string): string {
  return period.match(/\d{2}\/\d{2}/)?.[0] ?? period;
}
