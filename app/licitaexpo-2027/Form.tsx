"use client";
import { useRef, useState } from "react";
import { redirectToThankYou, submitLead } from "@/lib/lp/lead";
import { getCampaign } from "@/lib/lp3/campaign";
import CampoIsca from "@/components/lp/CampoIsca";
import { irParaObrigadoSemLead, pareceRobo } from "@/lib/lp/antirrobo";
import ForaDoPerfil from "@/components/lp/ForaDoPerfil";
import { FOTOS, type FormContent } from "./content";
import { PhotoSlot } from "./parts";

/* Formulário da v2. Visual próprio; campos, validação e payload IGUAIS aos da
   v1 (components/lp3/Form.tsx com consent.mode "notice", sem plano, vínculo ou
   modalidade):
   - Orgao_Municipio = "órgão – município" (o n8n lê essa chave), mais Orgao e
     Municipio separados em `extra`;
   - `c` (lib/lp3/campaign.ts), `consentimento` = content.consent.value;
   - webhook e /obrigado (withPii: false) de lib/lp/lead.ts. O redirect está no
     finally: acontece mesmo se o webhook falhar.
   - Filtro de servidor (04/12): quem responde "Não" também é enviado ao
     webhook, com `servidor: "nao"`, mas NÃO vai ao /obrigado (onde o Pixel
     dispara o Lead): vê content.servidor.naoMessage no lugar do formulário. */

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
  whatsapp: string;
  email: string;
  orgao: string;
  municipio: string;
  cargo: string;
  servidorPublico: string;
};
type Errors = Partial<Record<keyof Values, string>>;

function validate(field: keyof Values, value: string): string {
  switch (field) {
    case "nome":
      return value.trim().length >= 3 ? "" : "Informe seu nome completo.";
    case "whatsapp":
      return isValidCelular(value) ? "" : "Informe um celular válido com DDD, ex. 41 99999-9999.";
    case "email":
      return EMAIL_RE.test(value.trim()) ? "" : "Informe um e-mail válido.";
    case "orgao":
      return value.trim() ? "" : "Informe o órgão.";
    case "municipio":
      return value.trim() ? "" : "Informe o município.";
    case "servidorPublico":
      return value ? "" : "Selecione uma opção.";
    default:
      return "";
  }
}

const REQUIRED: (keyof Values)[] = ["nome", "whatsapp", "email", "orgao", "municipio", "servidorPublico"];

export default function Form({ content }: { content: FormContent }) {
  const [form, setForm] = useState<Values>({
    nome: "",
    whatsapp: "",
    email: "",
    orgao: "",
    municipio: "",
    cargo: "",
    servidorPublico: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [foraDoPerfil, setForaDoPerfil] = useState(false);
  const submittingRef = useRef(false);

  const update = (field: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const value = field === "whatsapp" ? formatWhatsapp(raw) : raw;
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
    REQUIRED.forEach((f) => {
      const err = validate(f, form[f]);
      if (err) next[f] = err;
    });
    setErrors(next);
    const firstError = Object.keys(next)[0];
    if (firstError) {
      document.getElementById(`f-${firstError}`)?.focus();
      return;
    }

    // Robô: mesma tela de sucesso, sem n8n e sem Lead (lib/lp/antirrobo.ts).
    const robo = pareceRobo(e.currentTarget);
    submittingRef.current = true;
    setSubmitting(true);
    const c = getCampaign(content.campaignFallback);
    const lead = {
      nome: form.nome.trim(),
      email: form.email.trim(),
      whatsapp: form.whatsapp,
      cargo: form.cargo.trim(),
      orgao: `${form.orgao.trim()} – ${form.municipio.trim()}`,
      servidorPublico: form.servidorPublico,
    };
    try {
      if (!robo) await submitLead(lead, content.formId, {
        produto: content.produto,
        paginaOrigem: content.paginaOrigem,
        campaignFallback: c,
        extra: {
          Orgao: form.orgao.trim(),
          Municipio: form.municipio.trim(),
          c,
          consentimento: content.consent.value,
          servidor: form.servidorPublico === "Sim" ? "sim" : "nao",
        },
      });
    } catch (err) {
      console.error("Falha ao enviar lead:", err);
    } finally {
      if (form.servidorPublico === "Sim") {
        if (robo) irParaObrigadoSemLead(content.thankYou.url);
        else redirectToThankYou(lead, content.thankYou);
      } else {
        setForaDoPerfil(true);
      }
    }
  }

  const field = (
    id: keyof Values,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> & { hint?: string; full?: boolean } = {},
  ) => {
    const { hint, full, ...rest } = props;
    const required = REQUIRED.includes(id);
    const err = errors[id];
    const describedBy = [err ? `err-${id}` : null, hint ? `hint-${id}` : null].filter(Boolean).join(" ");
    return (
      <div className={`lx27-field${full ? " lx27-field--full" : ""}${err ? " is-error" : ""}`}>
        <label htmlFor={`f-${id}`}>
          {label}
          {required ? <span aria-hidden="true"> *</span> : null}
        </label>
        <input
          id={`f-${id}`}
          name={id}
          value={form[id]}
          onChange={update(id)}
          onBlur={required ? blur(id) : undefined}
          required={required}
          aria-invalid={err ? "true" : undefined}
          aria-describedby={describedBy || undefined}
          {...rest}
        />
        {hint && !err ? (
          <span className="lx27-field__hint" id={`hint-${id}`}>
            {hint}
          </span>
        ) : null}
        {err ? (
          <span className="lx27-field__err" id={`err-${id}`} role="alert">
            {err}
          </span>
        ) : null}
      </div>
    );
  };

  const [meta, metaLine] = content.meta.split("\n\n");

  return (
    <section className="lx27-sec lx27-sec--navy lx27-form" aria-labelledby="inscricao-title" id="inscricao">
      <PhotoSlot photo={FOTOS.sala} className="lx27-form__photo" />
      <div className="lx27-wrap lx27-form__grid">
        <div className="lx27-form__intro">
          <p className="lx27-kicker">
            <span>{content.eyebrow}</span>
          </p>
          <h2 id="inscricao-title" className="lx27-h2" data-reveal>
            {content.title}
          </h2>
          <p className="lx27-lead">{meta}</p>
          {metaLine ? <p className="lx27-form__when">{metaLine}</p> : null}
          {/* "Como funciona" promete contato pelo WhatsApp: some para quem respondeu "Não". */}
          {foraDoPerfil ? null : (
            <div className="lx27-steps">
              <h3>{content.steps.title}</h3>
              <ol>
                {content.steps.items.map((s, i) => (
                  <li key={s}>
                    <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {foraDoPerfil ? (
          <ForaDoPerfil message={content.servidor.naoMessage} className="lx27-form__card lx27-form__fora" />
        ) : (
          <form className="lx27-form__card" onSubmit={handleSubmit} noValidate>
            <CampoIsca />
            <div className="lx27-form__fields">
              {field("nome", "Nome completo", { full: true, autoComplete: "name" })}
              {field("whatsapp", "WhatsApp", {
                type: "tel",
                inputMode: "numeric",
                maxLength: 13,
                autoComplete: "tel-national",
                placeholder: "41 99999-9999",
                hint: "Celular com DDD. O consultor liga por aqui.",
              })}
              {field("email", "E-mail", {
                type: "email",
                inputMode: "email",
                autoComplete: "email",
                placeholder: "nome@orgao.gov.br",
              })}
              {field("orgao", "Órgão", { autoComplete: "organization", placeholder: content.orgaoPlaceholder })}
              {field("municipio", "Município", { autoComplete: "address-level2", placeholder: "Cidade – UF" })}
              {field("cargo", "Cargo", { full: true, autoComplete: "organization-title" })}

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
                      onClick={() => {
                        setForm((f) => ({ ...f, servidorPublico: opt }));
                        setErrors((prev) => ({ ...prev, servidorPublico: undefined }));
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {errors.servidorPublico ? (
                  <span className="lx27-field__err" role="alert">
                    {errors.servidorPublico}
                  </span>
                ) : null}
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
