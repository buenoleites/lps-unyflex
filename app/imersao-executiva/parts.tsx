"use client";
import { useEffect } from "react";

/* Peças pequenas, copiadas de app/licitaexpo-2027/parts.tsx (08/12/2026):
   cabeçalho de seção e o observador do movimento ao rolar. */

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
