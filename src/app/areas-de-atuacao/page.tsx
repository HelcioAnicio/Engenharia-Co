import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SERVICES } from "@/data/services";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Áreas de Atuação | Engenharia — ${site.name}`,
  description: "Projetos, consultoria e laudos, e gerenciamento de obras — conheça as áreas de atuação da nossa equipe de engenharia.",
  path: "/areas-de-atuacao",
});

export default function AreasDeAtuacaoPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Áreas de Atuação" }]} />

      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Áreas de atuação
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Cobrimos o ciclo completo do seu projeto de engenharia — do estudo inicial ao acompanhamento da obra.
              Escolha a área ou fale com a gente para entender o que seu projeto precisa.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
