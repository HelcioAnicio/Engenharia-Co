import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { PROJECTS } from "@/data/projects";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Projetos de Engenharia em ${site.city} | ${site.name}`,
  description: "Uma amostra dos projetos, laudos e obras que já entregamos. Filtre por tipo de serviço ou segmento.",
  path: "/projetos",
});

export default function ProjetosPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Projetos" }]} />

      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Projetos que entregamos
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Uma amostra do que já colocamos de pé. Filtre por tipo de serviço ou segmento.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <ProjectsFilterGrid projects={[...PROJECTS]} />
        </Container>
      </section>
    </>
  );
}
