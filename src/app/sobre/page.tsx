import type { Metadata } from "next";
import { FiAward, FiCheckCircle, FiFileText, FiShield, FiUsers } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { UnsplashImage } from "@/components/ui/UnsplashImage";
import { site } from "@/data/site";
import { TEAM } from "@/data/team";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Sobre a ${site.name} | Empresa de Engenharia em ${site.city}`,
  description: `Conheça a ${site.name}: ${site.stats.years} anos de engenharia com CREA ativo, ART em toda entrega e foco em prazo e conformidade normativa.`,
  path: "/sobre",
});

const CREDENTIALS = [
  { icon: FiShield, text: `Registro ativo no ${site.crea}` },
  { icon: FiFileText, text: "Emissão de ART em todas as entregas" },
  { icon: FiCheckCircle, text: "Conformidade com as normas ABNT aplicáveis" },
  { icon: FiUsers, text: "Equipe multidisciplinar de engenheiros e especialistas" },
];

export default function SobrePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Sobre" }]} />

      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-secondary">Quem somos</p>
            <h1 className="font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Engenharia feita por quem assina embaixo
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              A {site.name} nasceu em {site.foundedYear} em {site.city} para resolver um problema que todo cliente de
              engenharia conhece: projeto atrasado, fora da norma ou entregue sem quem se responsabilize por ele.
              Fazemos o oposto: cada entrega tem responsável técnico, prazo definido e conformidade legal.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="mb-6 font-heading text-2xl font-bold text-primary sm:text-3xl">Nossa história</h2>
              <p className="text-base leading-relaxed text-ink-muted">
                Começamos como um escritório de projetos estruturais e crescemos para atender o ciclo completo:
                projeto, consultoria e gerenciamento, sempre com a mesma exigência técnica. Ao longo de{" "}
                {site.stats.years} anos, acompanhamos {site.stats.projects} projetos e mais de {site.stats.worksValue}{" "}
                em obras, sem abrir mão de um princípio simples: toda entrega sai com responsável técnico definido.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Hoje atendemos clientes industriais, comerciais, residenciais, do setor público e do agronegócio na
                região da {site.region} e em todo o {site.state}, com uma equipe multidisciplinar que resolve as
                interfaces entre as diferentes áreas da engenharia, para que você não precise fazer isso sozinho.
              </p>
            </div>
            <div className="relative h-80 overflow-hidden border border-border sm:h-96">
              <UnsplashImage
                photo="officeMeeting"
                alt="Equipe de engenharia em reunião técnica"
                fill
                sourceWidth={1200}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface-alt py-16 sm:py-20">
        <Container>
          <h2 className="mb-10 text-center font-heading text-2xl font-bold text-primary sm:text-3xl">
            Missão, Visão e Valores
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border border-border bg-white p-8">
              <h3 className="mb-3 font-heading text-lg font-bold text-primary">Missão</h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                Entregar soluções de engenharia seguras, dentro da norma e do orçamento, que viabilizem os projetos
                dos nossos clientes.
              </p>
            </div>
            <div className="border border-border bg-white p-8">
              <h3 className="mb-3 font-heading text-lg font-bold text-primary">Visão</h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                Ser referência em engenharia de projetos e consultiva na região da {site.region} e no {site.state}.
              </p>
            </div>
            <div className="border border-border bg-white p-8">
              <h3 className="mb-3 font-heading text-lg font-bold text-primary">Valores</h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                Responsabilidade técnica · Transparência · Prazo · Segurança · Rigor normativo.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div className="relative h-80 overflow-hidden border border-border sm:h-96 lg:order-2">
              <UnsplashImage
                photo="drafting"
                alt="Prancheta de projeto de engenharia com detalhamento técnico"
                fill
                sourceWidth={1200}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="lg:order-1">
              <h2 className="mb-6 font-heading text-2xl font-bold text-primary sm:text-3xl">
                Credenciais e responsabilidade técnica
              </h2>
              <ul className="flex flex-col gap-5">
                {CREDENTIALS.map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-alt text-primary">
                      <item.icon aria-hidden />
                    </span>
                    <span className="pt-1.5 text-sm leading-relaxed text-ink-muted">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-surface-alt py-16 sm:py-20">
        <Container>
          <div className="mb-10 flex items-center gap-3">
            <FiAward className="text-2xl text-accent-dark" aria-hidden />
            <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">Nossa equipe</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member) => (
              <div key={member.name} className="overflow-hidden border border-border bg-white">
                <div className="relative h-56">
                  <UnsplashImage
                    photo={member.photo}
                    alt={member.name}
                    fill
                    sourceWidth={500}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-sm font-bold text-primary">{member.name}</h3>
                  <p className="mt-1 text-xs text-secondary">{member.title}</p>
                  <p className="mt-2 text-xs uppercase tracking-wide text-accent-dark">{member.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 text-center sm:py-20">
        <Container>
          <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
            Conheça os projetos que já entregamos
          </h2>
          <div className="mt-8">
            <Button href="/projetos" size="lg">
              Ver projetos
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
