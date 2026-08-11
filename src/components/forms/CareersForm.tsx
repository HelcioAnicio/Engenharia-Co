"use client";

import { useState, type FormEvent } from "react";
import { FiCheckCircle, FiLoader } from "react-icons/fi";

type Status = "idle" | "loading" | "success" | "error";

export function CareersForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("website")) {
      setStatus("success");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      console.warn("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY não configurada.");
      setStatus("error");
      setErrorMessage("Formulário ainda não configurado para envio. Escreva para o e-mail de contato enquanto isso.");
      return;
    }

    setStatus("loading");
    formData.append("access_key", accessKey);
    formData.append("subject", "Nova candidatura — Trabalhe Conosco");

    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const result = await response.json();
      if (result.success) {
        setStatus("success");
        form.reset();
      } else {
        throw new Error(result.message ?? "Falha no envio");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Não foi possível enviar. Tente novamente mais tarde.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 border border-success/30 bg-success/5 p-10 text-center">
        <FiCheckCircle className="text-4xl text-success" aria-hidden />
        <p className="font-heading text-lg font-bold text-primary">
          Recebemos sua candidatura. Obrigado pelo interesse!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-name" className="text-sm font-medium text-primary">
            Nome <span className="text-accent">*</span>
          </label>
          <input
            id="c-name"
            name="name"
            required
            className="rounded border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-email" className="text-sm font-medium text-primary">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="c-email"
            type="email"
            name="email"
            required
            className="rounded border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="c-area" className="text-sm font-medium text-primary">
          Área de interesse <span className="text-accent">*</span>
        </label>
        <input
          id="c-area"
          name="area"
          required
          placeholder="Ex.: Projetos, Consultoria, Gerenciamento de Obras"
          className="rounded border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="c-resume" className="text-sm font-medium text-primary">
          Link do currículo (Drive, LinkedIn etc.)
        </label>
        <input
          id="c-resume"
          name="resume_link"
          type="url"
          placeholder="https://"
          className="rounded border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="c-message" className="text-sm font-medium text-primary">
          Mensagem
        </label>
        <textarea
          id="c-message"
          name="message"
          rows={4}
          className="rounded border border-border bg-white px-4 py-3 text-sm text-ink outline-none focus:border-primary"
        />
      </div>

      {status === "error" && <p className="text-sm font-medium text-red-600">{errorMessage}</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-2 inline-flex items-center justify-center gap-2 rounded bg-accent px-8 py-4 text-base font-heading font-semibold text-white shadow-[0_4px_14px_0_rgba(241,89,0,0.35)] transition-all hover:bg-accent-dark disabled:opacity-60"
      >
        {status === "loading" && <FiLoader className="animate-spin" aria-hidden />}
        {status === "loading" ? "Enviando…" : "Enviar candidatura"}
      </button>
    </form>
  );
}
