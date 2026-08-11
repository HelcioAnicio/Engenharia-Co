import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { PROCESS_STEPS } from "@/data/process";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Como Trabalhamos | ${site.name}`,
  description: "Sem caixa preta: veja as seis etapas do nosso processo, do diagnóstico à entrega com ART registrada.",
  path: "/processo",
});

export default function ProcessoPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Processo" }]} />

      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Como trabalhamos
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Sem caixa preta. Você sabe em que etapa o projeto está, o que vem a seguir e quando.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <ol className="relative mx-auto flex max-w-3xl flex-col gap-10 border-l border-border pl-8 sm:pl-10">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="relative">
                <span className="absolute -left-[43px] flex h-8 w-8 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-white sm:-left-[53px]">
                  {step.number}
                </span>
                <h2 className="font-heading text-xl font-bold text-primary">{step.title}</h2>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-border bg-surface-alt py-16 text-center sm:py-20">
        <Container>
          <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
            Comece pelo diagnóstico
          </h2>
          <div className="mt-8">
            <Button href="/contato" size="lg">
              Solicitar Orçamento
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
