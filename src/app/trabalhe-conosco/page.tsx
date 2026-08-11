import type { Metadata } from "next";
import { FiTarget, FiTrendingUp, FiUsers } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CareersForm } from "@/components/forms/CareersForm";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Trabalhe Conosco | ${site.name}`,
  description: "Buscamos profissionais que levam prazo e responsabilidade técnica a sério. Conheça a cultura e envie seu currículo.",
  path: "/trabalhe-conosco",
});

const CULTURE = [
  {
    icon: FiTarget,
    title: "Responsabilidade em primeiro lugar",
    description: "Quem assina o projeto acompanha o projeto — do escopo à entrega.",
  },
  {
    icon: FiTrendingUp,
    title: "Crescimento técnico contínuo",
    description: "Incentivamos atualização normativa e especialização dentro das disciplinas de engenharia.",
  },
  {
    icon: FiUsers,
    title: "Times multidisciplinares",
    description: "Projeto, consultoria e obra trabalham juntos — não em silos separados.",
  },
];

export default function TrabalheConoscoPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Trabalhe Conosco" }]} />

      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Faça engenharia com a gente
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Buscamos profissionais que levam prazo e responsabilidade técnica a sério.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="mb-8 font-heading text-2xl font-bold text-primary">Como é trabalhar aqui</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {CULTURE.map((item) => (
              <div key={item.title} className="border border-border bg-white p-8">
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded bg-surface-alt text-primary">
                  <item.icon aria-hidden />
                </span>
                <h3 className="mb-2 font-heading text-base font-bold text-primary">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-surface-alt py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-2 font-heading text-2xl font-bold text-primary">Vagas abertas</h2>
            <p className="mb-8 text-sm leading-relaxed text-ink-muted">
              No momento não temos vagas abertas, mas você pode enviar seu currículo — avaliamos candidaturas
              espontâneas para futuras posições.
            </p>
            <div className="border border-border bg-white p-6 sm:p-10">
              <CareersForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
