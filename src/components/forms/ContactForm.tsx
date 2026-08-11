"use client";

import { useState, type FormEvent } from "react";
import { FiCheckCircle, FiLoader } from "react-icons/fi";

type Status = "idle" | "loading" | "success" | "error";

const SERVICE_OPTIONS = ["Projeto", "Consultoria/Laudo", "Gerenciamento de Obra", "Outro"];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    // Honeypot anti-spam: campo invisível que só bots preenchem.
    if (formData.get("website")) {
      setStatus("success");
      return;
    }

    if (!formData.get("privacy")) {
      setStatus("error");
      setErrorMessage("Confirme que você concorda com a Política de Privacidade.");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      console.warn(
        "NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY não configurada. Cadastre uma chave gratuita em web3forms.com para ativar o envio do formulário."
      );
      setStatus("error");
      setErrorMessage(
        "Formulário ainda não configurado para envio. Fale com a gente pelo WhatsApp enquanto isso."
      );
      return;
    }

    setStatus("loading");
    formData.append("access_key", accessKey);
    formData.append("subject", "Nova solicitação de orçamento — site institucional");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (result.success) {
        setStatus("success");
        form.reset();
      } else {
        throw new Error(result.message ?? "Falha no envio");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Não foi possível enviar. Tente novamente ou chame no WhatsApp.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 border border-success/30 bg-success/5 p-10 text-center">
        <FiCheckCircle className="text-4xl text-success" aria-hidden />
        <p className="font-heading text-lg font-bold text-primary">
          Recebemos sua solicitação. Um engenheiro entra em contato em até 1 dia útil.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Nome" name="name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Telefone / WhatsApp" name="phone" type="tel" required autoComplete="tel" />
        <Field label="Empresa" name="company" required={false} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="service" className="text-sm font-medium text-primary">
            Tipo de serviço <span className="text-accent">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            defaultValue=""
            className="rounded border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary invalid:text-ink-muted"
          >
            <option value="" disabled>
              Selecione uma opção
            </option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <Field label="Cidade do projeto" name="city" required />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium text-primary">
          Descreva seu projeto <span className="text-accent">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="rounded border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary"
        />
      </div>

      <Field label="Como nos conheceu?" name="source" required={false} />

      <label className="flex items-start gap-3 text-sm text-ink-muted">
        <input type="checkbox" name="privacy" required className="mt-1 h-4 w-4 accent-accent" />
        <span>
          Concordo com a{" "}
          <a href="/politica-de-privacidade" className="text-primary underline hover:text-accent-dark">
            Política de Privacidade
          </a>{" "}
          <span className="text-accent">*</span>
        </span>
      </label>

      {status === "error" && <p className="text-sm font-medium text-red-600">{errorMessage}</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-2 inline-flex items-center justify-center gap-2 rounded bg-accent px-8 py-4 text-base font-heading font-semibold text-white shadow-[0_4px_14px_0_rgba(241,89,0,0.35)] transition-all hover:bg-accent-dark disabled:opacity-60"
      >
        {status === "loading" && <FiLoader className="animate-spin" aria-hidden />}
        {status === "loading" ? "Enviando…" : "Enviar solicitação"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = true,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-primary">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="rounded border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary"
      />
    </div>
  );
}
