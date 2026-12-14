"use client";
import { useRef, useState } from "react";
import {
  submitLead,
  redirectToThankYou,
  type LeadForm as LeadFormValues,
  type ThankYouOptions,
} from "@/lib/lp/lead";
import { irParaObrigadoSemLead, pareceRobo } from "@/lib/lp/antirrobo";
import CampoIsca from "./CampoIsca";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatWhatsapp(value: string): string {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return d;
  if (d.length <= 7) return `${d.slice(0, 2)} ${d.slice(2)}`;
  return `${d.slice(0, 2)} ${d.slice(2, 7)}-${d.slice(7)}`;
}

function validateField(field: string, value: string): string {
  switch (field) {
    case "nome":
      return value.trim() ? "" : "Informe seu nome.";
    case "email":
      return EMAIL_RE.test(value.trim()) ? "" : "Informe um e-mail válido.";
    case "whatsapp":
      return value.replace(/\D/g, "").length === 11
        ? ""
        : "Informe um celular válido com DDD.";
    case "orgao":
      return value.trim() ? "" : "Informe o órgão ou município.";
    case "servidorPublico":
      return value ? "" : "Selecione uma opção.";
    case "vinculo":
      return value ? "" : "Selecione uma opção.";
    case "modalidade":
      return value ? "" : "Selecione uma opção.";
    default:
      return "";
  }
}

interface FieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  error?: string;
  required?: boolean;
  full?: boolean;
  autoComplete?: string;
  placeholder?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
}

function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  required,
  full,
  autoComplete,
  placeholder,
  inputMode,
  maxLength,
}: FieldProps) {
  return (
    <div
      className={`lp-form__field${full ? " lp-form__field--full" : ""}${
        error ? " is-error" : ""
      }`}
    >
      <label htmlFor={`f-${id}`}>
        {label}
        {required ? (
          <span className="req" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      <input
        id={`f-${id}`}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `err-${id}` : undefined}
      />
      {error ? (
        <span className="lp-form__err" id={`err-${id}`}>
          {error}
        </span>
      ) : null}
    </div>
  );
}

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  options: { value: string; label: string }[];
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onBlur?: () => void;
  error?: string;
}

/** Select nativo (o dropdown do sistema é o que melhor funciona no celular),
 *  com a mesma casca visual dos inputs. O wrapper .lp-form__select carrega a
 *  seta custom (::after); .is-placeholder pinta o "Selecione…" em muted, já
 *  que CSS não estiliza o texto exibido de um <select> por <option>. */
function SelectField({
  id,
  label,
  value,
  options,
  placeholder,
  onChange,
  onBlur,
  error,
}: SelectFieldProps) {
  return (
    <div
      className={`lp-form__field lp-form__field--full${
        error ? " is-error" : ""
      }`}
    >
      <label htmlFor={`f-${id}`}>
        {label}
        <span className="req" aria-hidden="true">
          {" "}
          *
        </span>
      </label>
      <div className="lp-form__select">
        <select
          id={`f-${id}`}
          name={id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required
          className={value === "" ? "is-placeholder" : undefined}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `err-${id}` : undefined}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      {error ? (
        <span className="lp-form__err" id={`err-${id}`}>
          {error}
        </span>
      ) : null}
    </div>
  );
}

export interface VinculoConfig {
  label: string;
  options: { value: string; label: string }[];
}

export default function LeadForm({
  formId,
  submitLabel,
  thankYou,
  modalidade,
  vinculo,
  produto,
  paginaOrigem,
  tituloProduto,
  orgaoRequired = true,
}: {
  formId: string;
  submitLabel: string;
  thankYou?: ThankYouOptions;
  /** Campo opcional de modalidade (toggle). A chave `modalidade` só entra no
   *  state — e portanto no payload — quando esta prop é passada. */
  /** `labels` (opcional): rótulos dos botões; o payload manda `options`. */
  modalidade?: { label: string; options: [string, string]; labels?: [string, string] };
  /** Substitui o toggle "É servidor público?" por um <select>. Quando presente,
   *  o state tem `vinculo` (e não `servidorPublico`), então o payload manda
   *  `vinculo` e NÃO manda Orgao_Publico. */
  vinculo?: VinculoConfig;
  /** Vão para o payload como `produto` e `pagina_origem` (só quando definidos). */
  produto?: string;
  paginaOrigem?: string;
  /** Token do produto no `titulo` do lead (lib/lp/lead.ts → buildLeadTitle). */
  tituloProduto?: string;
  /** Órgão/Município deixa de ser obrigatório quando `false` (o campo continua
   *  no payload, vazio se não preenchido — como o cargo). */
  orgaoRequired?: boolean;
}) {
  const [form, setForm] = useState<LeadFormValues>({
    nome: "",
    email: "",
    whatsapp: "",
    cargo: "",
    orgao: "",
    ...(vinculo ? { vinculo: "" } : { servidorPublico: "" }),
    ...(modalidade ? { modalidade: "" } : {}),
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof LeadFormValues, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  // Guarda reentrante do submit: o estado `submitting` só desabilita o botão
  // após o re-render, então um duplo-clique rápido dispararia dois POSTs (lead
  // duplicado no n8n). O ref é síncrono e fecha essa janela.
  const submittingRef = useRef(false);

  function update(field: keyof LeadFormValues) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const raw = e.target.value;
      const value = field === "whatsapp" ? formatWhatsapp(raw) : raw;
      setForm((f) => ({ ...f, [field]: value }));
      setErrors((prev) =>
        prev[field] ? { ...prev, [field]: undefined } : prev,
      );
    };
  }

  function handleBlur(field: keyof LeadFormValues) {
    return () => {
      const err = validateField(field, form[field] ?? "");
      setErrors((prev) => ({ ...prev, [field]: err || undefined }));
    };
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current) return;
    const next: Partial<Record<keyof LeadFormValues, string>> = {};
    const required: Array<keyof LeadFormValues> = [
      "nome",
      "email",
      "whatsapp",
      ...(orgaoRequired ? (["orgao"] as const) : []),
      vinculo ? "vinculo" : "servidorPublico",
      ...(modalidade ? (["modalidade"] as const) : []),
    ];
    required.forEach((f) => {
      const err = validateField(f, form[f] ?? "");
      if (err) next[f] = err;
    });
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Robô: mesma tela de sucesso, sem n8n e sem Lead (lib/lp/antirrobo.ts).
    const robo = pareceRobo(e.currentTarget);
    submittingRef.current = true;
    setSubmitting(true);
    try {
      if (!robo) await submitLead(form, formId, { produto, paginaOrigem, tituloProduto });
    } catch (err) {
      console.error("Falha ao enviar lead:", err);
    } finally {
      if (robo) irParaObrigadoSemLead(thankYou?.url);
      else redirectToThankYou(form, thankYou);
    }
  }

  return (
    <form className="lp-form" onSubmit={handleSubmit} noValidate>
      <CampoIsca />
      <div className="lp-form__grid">
        <Field
          id="nome"
          label="Nome"
          required
          value={form.nome}
          onChange={update("nome")}
          onBlur={handleBlur("nome")}
          error={errors.nome}
          autoComplete="name"
        />
        <Field
          id="email"
          label="E-mail"
          type="email"
          inputMode="email"
          required
          value={form.email}
          onChange={update("email")}
          onBlur={handleBlur("email")}
          error={errors.email}
          autoComplete="email"
          placeholder="nome@orgao.gov.br"
        />
        <Field
          id="whatsapp"
          label="WhatsApp"
          type="tel"
          inputMode="numeric"
          maxLength={15}
          required
          value={form.whatsapp}
          onChange={update("whatsapp")}
          onBlur={handleBlur("whatsapp")}
          error={errors.whatsapp}
          autoComplete="tel"
          placeholder="00 00000-0000"
        />
        <Field
          id="cargo"
          label="Cargo / Setor"
          value={form.cargo}
          onChange={update("cargo")}
          autoComplete="organization-title"
        />
        <Field
          id="orgao"
          label="Órgão / Município"
          required={orgaoRequired}
          full
          value={form.orgao}
          onChange={update("orgao")}
          onBlur={orgaoRequired ? handleBlur("orgao") : undefined}
          error={errors.orgao}
        />

        {vinculo ? (
          <SelectField
            id="vinculo"
            label={vinculo.label}
            placeholder="Selecione…"
            value={form.vinculo ?? ""}
            options={vinculo.options}
            onChange={update("vinculo")}
            onBlur={handleBlur("vinculo")}
            error={errors.vinculo}
          />
        ) : (
          <div
            className={`lp-form__field lp-form__field--full${
              errors.servidorPublico ? " is-error" : ""
            }`}
          >
            <span className="lp-form__toggle-label">
              É servidor público?{" "}
              <span className="req" aria-hidden="true">
                *
              </span>
            </span>
            <div
              className="lp-form__toggle-group"
              role="group"
              aria-label="É servidor público?"
            >
              {["Sim", "Não"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`lp-form__toggle-btn${
                    form.servidorPublico === opt ? " is-active" : ""
                  }`}
                  onClick={() => {
                    setForm((f) => ({ ...f, servidorPublico: opt }));
                    setErrors((prev) => ({
                      ...prev,
                      servidorPublico: undefined,
                    }));
                  }}
                  aria-pressed={form.servidorPublico === opt}
                >
                  {opt}
                </button>
              ))}
            </div>
            {errors.servidorPublico ? (
              <span className="lp-form__err">{errors.servidorPublico}</span>
            ) : null}
          </div>
        )}

        {modalidade ? (
          <div
            className={`lp-form__field lp-form__field--full${
              errors.modalidade ? " is-error" : ""
            }`}
          >
            <span className="lp-form__toggle-label">
              {modalidade.label}{" "}
              <span className="req" aria-hidden="true">
                *
              </span>
            </span>
            <div
              className="lp-form__toggle-group"
              role="group"
              aria-label={modalidade.label}
            >
              {modalidade.options.map((opt, i) => (
                <button
                  key={opt}
                  type="button"
                  className={`lp-form__toggle-btn${
                    form.modalidade === opt ? " is-active" : ""
                  }`}
                  onClick={() => {
                    setForm((f) => ({ ...f, modalidade: opt }));
                    setErrors((prev) => ({ ...prev, modalidade: undefined }));
                  }}
                  aria-pressed={form.modalidade === opt}
                >
                  {modalidade.labels?.[i] ?? opt}
                </button>
              ))}
            </div>
            {errors.modalidade ? (
              <span className="lp-form__err">{errors.modalidade}</span>
            ) : null}
          </div>
        ) : null}
      </div>

      <button
        type="submit"
        className="btn btn--primary btn--lg lp-form__submit"
        disabled={submitting}
      >
        {submitting ? "Enviando..." : submitLabel}
      </button>
    </form>
  );
}
