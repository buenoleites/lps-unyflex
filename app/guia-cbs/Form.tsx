"use client";
import { useEffect, useRef, useState } from "react";
import { redirectToThankYou, submitLead } from "@/lib/lp/lead";
import { getCampaign } from "@/lib/lp3/campaign";
import { ARQUIVOS, type FormContent } from "./content";
import Downloads from "./Downloads";

/* Formulário do guia (10/12/2026), no visual da /imersao-executiva.
   Campos: Nome, E-mail, WhatsApp (OPCIONAL, decisão do Gustavo), Setor
   (select), Órgão e o Sim/Não do servidor.

   Envio: lib/lp/lead.ts → webhook n8n, com formId lp-guia-cbs e produto
   guia-cbs. Chaves para o n8n:
   - `setor`: o valor do select (também vai em `cargo`, que o OMIE lê como
     Cargo_Setor);
   - `servidor`: "sim" | "nao". O n8n manda o "nao" para a lista separada do
     E-goi e só abre oportunidade no OMIE para "sim" de Compras, Contratos e
     Jurídico (decisões de 10/12).
   - Orgao, consentimento e `c`, como na Imersão.

   "Sim" vai ao /guia-cbs/obrigado (Lead no Pixel). "Não" fica na página, vê
   a mensagem e os downloads, sem Lead. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatWhatsapp(value: string): string {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return d;
  if (d.length <= 7) return `${d.slice(0, 2)} ${d.slice(2)}`;
  return `${d.slice(0, 2)} ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** Celular brasileiro: DD (11–99) + 9 + 8 dígitos, sem o mesmo dígito repetido. */
function isValidCelular(value: string): boolean {
  const d = value.replace(/\D/g, "");
  if (!/^[1-9][1-9]9\d{8}$/.test(d)) return false;
  return !/^(\d)\1{8}$/.test(d.slice(2));
}

type Values = {
  nome: string;
  email: string;
  whatsapp: string;
  setor: string;
  orgao: string;
  servidorPublico: string;
};
type Errors = Partial<Record<keyof Values, string>>;

function validate(field: keyof Values, value: string): string {
  switch (field) {
    case "nome":
      return value.trim().length >= 3 ? "" : "Informe seu nome completo.";
    case "email":
      return EMAIL_RE.test(value.trim()) ? "" : "Informe um e-mail válido.";
    case "whatsapp":
      // Opcional: só valida se a pessoa começou a digitar.
      return !value.trim() || isValidCelular(value) ? "" : "Confira o celular com DDD, ex. 41 99999-9999.";
    case "setor":
      return value ? "" : "Selecione o seu setor.";
    case "orgao":
      return value.trim() ? "" : "Informe o órgão.";
    case "servidorPublico":
      return value ? "" : "Selecione uma opção.";
    default:
      return "";
  }
}

const REQUIRED: (keyof Values)[] = ["nome", "email", "setor", "orgao", "servidorPublico"];
const CHECK: (keyof Values)[] = ["nome", "email", "whatsapp", "setor", "orgao", "servidorPublico"];

function NaoMessage({ message }: { message: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "center" });
  }, []);
  return (
    <div ref={ref} className="lx27-form__card lx27-form__fora" role="status" tabIndex={-1}>
      <p>{message}</p>
      <Downloads files={ARQUIVOS} light />
    </div>
  );
}

export default function Form({ content }: { content: FormContent }) {
  const [form, setForm] = useState<Values>({
    nome: "",
    email: "",
    whatsapp: "",
    setor: "",
    orgao: "",
    servidorPublico: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [foraDoPerfil, setForaDoPerfil] = useState(false);
  const submittingRef = useRef(false);

  const set = (field: keyof Values, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };
  const blur = (field: keyof Values) => () => {
    const err = validate(field, form[field]);
    setErrors((prev) => ({ ...prev, [field]: err || undefined }));
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current) return;

    const next: Errors = {};
    CHECK.forEach((f) => {
      const err = validate(f, form[f]);
      if (err) next[f] = err;
    });
    setErrors(next);
    const firstError = Object.keys(next)[0];
    if (firstError) {
      document.getElementById(`f-${firstError}`)?.focus();
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    const c = getCampaign(content.campaignFallback);
    const lead = {
      nome: form.nome.trim(),
      email: form.email.trim(),
      whatsapp: form.whatsapp,
      cargo: form.setor,
      orgao: form.orgao.trim(),
      servidorPublico: form.servidorPublico,
    };
    try {
      await submitLead(lead, content.formId, {
        produto: content.produto,
        paginaOrigem: content.paginaOrigem,
        campaignFallback: c,
        extra: {
          Orgao: form.orgao.trim(),
          setor: form.setor,
          c,
          consentimento: content.consent.value,
          servidor: form.servidorPublico === "Sim" ? "sim" : "nao",
        },
      });
    } catch (err) {
      console.error("Falha ao enviar lead:", err);
    } finally {
      if (form.servidorPublico === "Sim") {
        redirectToThankYou(lead, { url: content.thankYouUrl, withPii: false });
      } else {
        setForaDoPerfil(true);
      }
    }
  }

  const err = (id: keyof Values) =>
    errors[id] ? (
      <span className="lx27-field__err" id={`err-${id}`} role="alert">
        {errors[id]}
      </span>
    ) : null;

  const field = (
    id: "nome" | "email" | "whatsapp" | "orgao",
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> & { hint?: string; full?: boolean } = {},
  ) => {
    const { hint, full, ...rest } = props;
    const required = REQUIRED.includes(id);
    const describedBy = [errors[id] ? `err-${id}` : null, hint ? `hint-${id}` : null].filter(Boolean).join(" ");
    return (
      <div className={`lx27-field${full ? " lx27-field--full" : ""}${errors[id] ? " is-error" : ""}`}>
        <label htmlFor={`f-${id}`}>
          {label}
          {required ? <span aria-hidden="true"> *</span> : <span className="gc-optional"> (opcional)</span>}
        </label>
        <input
          id={`f-${id}`}
          name={id}
          value={form[id]}
          onChange={(e) => set(id, id === "whatsapp" ? formatWhatsapp(e.target.value) : e.target.value)}
          onBlur={blur(id)}
          required={required}
          aria-invalid={errors[id] ? "true" : undefined}
          aria-describedby={describedBy || undefined}
          {...rest}
        />
        {hint && !errors[id] ? (
          <span className="lx27-field__hint" id={`hint-${id}`}>
            {hint}
          </span>
        ) : null}
        {err(id)}
      </div>
    );
  };

  return (
    <section className="lx27-sec lx27-sec--navy lx27-form" aria-labelledby="inscricao-title" id="inscricao">
      <div className="lx27-wrap lx27-form__grid">
        <div className="lx27-form__intro">
          <p className="lx27-kicker">
            <span>{content.eyebrow}</span>
          </p>
          <h2 id="inscricao-title" className="lx27-h2" data-reveal>
            {content.title}
          </h2>
          <p className="lx27-lead">{content.lead}</p>
        </div>

        {foraDoPerfil ? (
          <NaoMessage message={content.servidor.naoMessage} />
        ) : (
          <form className="lx27-form__card" onSubmit={handleSubmit} noValidate>
            <div className="lx27-form__fields">
              {field("nome", "Nome completo", { full: true, autoComplete: "name" })}
              {field("email", "E-mail", {
                type: "email",
                inputMode: "email",
                autoComplete: "email",
                placeholder: "nome@orgao.gov.br",
                hint: "O link do guia também vai para cá.",
              })}
              {field("whatsapp", "WhatsApp", {
                type: "tel",
                inputMode: "numeric",
                maxLength: 13,
                autoComplete: "tel-national",
                placeholder: "41 99999-9999",
              })}

              <div className={`lx27-field${errors.setor ? " is-error" : ""}`}>
                <label htmlFor="f-setor">
                  Setor<span aria-hidden="true"> *</span>
                </label>
                <select
                  id="f-setor"
                  name="setor"
                  className="gc-select"
                  value={form.setor}
                  onChange={(e) => set("setor", e.target.value)}
                  onBlur={blur("setor")}
                  required
                  aria-invalid={errors.setor ? "true" : undefined}
                  aria-describedby={errors.setor ? "err-setor" : undefined}
                >
                  <option value="" disabled>
                    Selecione
                  </option>
                  {content.setores.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                {err("setor")}
              </div>
              {field("orgao", "Órgão", { autoComplete: "organization", placeholder: content.orgaoPlaceholder })}

              <div className={`lx27-field lx27-field--full${errors.servidorPublico ? " is-error" : ""}`}>
                <span className="lx27-field__label" id="lbl-servidor">
                  {content.servidor.label}
                  <span aria-hidden="true"> *</span>
                </span>
                <div className="lx27-toggle" role="group" aria-labelledby="lbl-servidor">
                  {["Sim", "Não"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      id={opt === "Sim" ? "f-servidorPublico" : undefined}
                      aria-pressed={form.servidorPublico === opt}
                      onClick={() => set("servidorPublico", opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {err("servidorPublico")}
              </div>
            </div>

            <p className="lx27-form__notice">{content.consent.label}</p>
            <button type="submit" className="lx27-btn lx27-btn--cyan lx27-btn--block" disabled={submitting}>
              {submitting ? "Enviando…" : content.submitLabel}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
