import { FiCheckCircle } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { UnsplashImage } from "@/components/ui/UnsplashImage";
import type { Service } from "@/data/services";

export function ServicePageTemplate({ service }: { service: Service }) {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", href: "/" },
          { label: "Áreas de Atuação", href: "/areas-de-atuacao" },
          { label: service.name },
        ]}
      />

      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-secondary">Áreas de atuação</p>
              <h1 className="font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">
                {service.name}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted">{service.intro}</p>
              <div className="mt-8">
                <Button href="/contato">Solicitar orçamento deste serviço</Button>
              </div>
            </div>
            <div className="relative h-72 overflow-hidden border border-border sm:h-96">
              <UnsplashImage
                photo={service.image}
                alt={service.name}
                fill
                sourceWidth={1200}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 font-heading text-2xl font-bold text-primary">O que entregamos</h2>
              <ul className="flex flex-col gap-4">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <FiCheckCircle className="mt-1 shrink-0 text-accent-dark" aria-hidden />
                    <span className="text-sm leading-relaxed text-ink-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-6 font-heading text-2xl font-bold text-primary">Como funciona</h2>
              <ol className="flex flex-col gap-6">
                {service.steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-primary font-mono text-xs font-bold text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-bold text-primary">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface-alt py-16 sm:py-20">
        <Container>
          <h2 className="mb-4 font-heading text-2xl font-bold text-primary">Normas e conformidade</h2>
          <p className="max-w-3xl text-sm leading-relaxed text-ink-muted">{service.standards}</p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="mb-8 font-heading text-2xl font-bold text-primary">Perguntas frequentes</h2>
          <div className="mx-auto flex max-w-3xl flex-col divide-y divide-border border-y border-border">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-heading text-sm font-bold text-primary">
                  {faq.question}
                  <span className="ml-4 shrink-0 text-lg text-secondary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href="/contato" size="lg">
              Solicitar orçamento deste serviço
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
