import type { Metadata } from "next";
import Link from "next/link";
import {
  FiArrowDown,
  FiArrowRight,
  FiCheckCircle,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import { FaHandshake } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatBar } from "@/components/ui/StatBar";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SegmentCard } from "@/components/ui/SegmentCard";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PostCard } from "@/components/blog/PostCard";
import { UnsplashImage } from "@/components/ui/UnsplashImage";
import { SERVICES } from "@/data/services";
import { SEGMENTS } from "@/data/segments";
import { PROJECTS } from "@/data/projects";
import { BLOG_POSTS } from "@/data/blog";
import { TESTIMONIALS } from "@/data/testimonials";
import { PROCESS_STEPS } from "@/data/process";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `${site.name} | Projetos, Consultoria e Gerenciamento de Engenharia em ${site.city}`,
  description: `Empresa de engenharia em ${site.city}. Projetos executivos, laudos técnicos e gerenciamento de obras com CREA ativo e ART. Solicite um orçamento.`,
  path: "/",
});

const WHY_US = [
  {
    icon: FiShield,
    title: "Responsabilidade técnica de verdade",
    description: "CREA ativo e ART em toda entrega: não terceirizamos a assinatura.",
  },
  {
    icon: FiCheckCircle,
    title: "Prazo que se cumpre",
    description: "Cronograma definido no início e reportes de andamento, sem sumiço.",
  },
  {
    icon: FiUsers,
    title: "Conformidade normativa",
    description: "Projetos dentro das normas ABNT e das exigências dos órgãos locais.",
  },
  {
    icon: FaHandshake,
    title: "Um só interlocutor",
    description: "Você não vira gerente de projetos: a gente coordena as disciplinas.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-primary">
        <div className="absolute inset-0">
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/videos/hero-construction-poster.jpg"
          >
            <source src="/videos/hero-construction.webm" type="video/webm" />
            <source src="/videos/hero-construction.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
          <div className="absolute inset-0 bg-primary/20" />
          <div className="technical-grid-bg-dark absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_30%_20%,#000_60%,transparent_100%)]" />
        </div>
        <Container className="relative py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl rounded-md border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
            <span className="mb-6 inline-flex items-center gap-2 rounded-sm border border-accent/40 bg-accent/15 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-accent">
              <FiShield aria-hidden />
              Engenharia com responsabilidade técnica
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Projetos de engenharia que saem do papel no prazo, na norma e no orçamento.
            </h1>
            <p className="mt-6 max-w-2xl border-l-2 border-accent py-1 pl-5 text-lg leading-relaxed text-white/85">
              Da concepção ao &ldquo;as built&rdquo;, entregamos projetos, laudos e gerenciamento de obras com CREA
              ativo, ART em cada entrega e compromisso com as normas ABNT.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="/contato" size="lg" icon={<FiArrowRight aria-hidden />}>
                Solicitar Orçamento
              </Button>
              <Button
                href="/projetos"
                variant="outline"
                size="lg"
                icon={<FiArrowDown aria-hidden />}
                className="border-white/40 text-white hover:border-white hover:bg-white/10"
              >
                Ver Projetos
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <StatBar />

      {/* O que fazemos */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Nossas especialidades"
              title="Uma equipe, todas as etapas do seu projeto"
            />
            <p className="max-w-md text-sm leading-relaxed text-ink-muted">
              Reunimos projeto, consultoria e execução sob a mesma responsabilidade técnica. Você fala com um
              interlocutor, e não precisa coordenar cinco fornecedores.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      {/* Por que a gente + processo resumo */}
      <section className="border-y border-border bg-surface-alt py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Vantagens competitivas"
                title={`Por que empresas escolhem trabalhar com a ${site.shortName}`}
              />
              <ul className="mt-8 flex flex-col gap-6">
                {WHY_US.map((item) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm">
                      <item.icon aria-hidden />
                    </span>
                    <div>
                      <h3 className="mb-1 font-heading text-base font-bold text-primary">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="technical-grid-bg relative overflow-hidden bg-primary p-8 text-white sm:p-10">
                <h3 className="relative mb-8 border-b border-white/15 pb-4 text-xs font-bold uppercase tracking-widest text-white/70">
                  Como trabalhamos
                </h3>
                <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-4">
                  {PROCESS_STEPS.slice(0, 4).map((step) => (
                    <div key={step.number} className="flex flex-col gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded border border-white/20 bg-white/10 font-mono text-sm text-white">
                        {step.number}
                      </div>
                      <h4 className="font-heading text-sm font-bold text-white">{step.title}</h4>
                      <p className="text-xs leading-relaxed text-white/70">{step.description}</p>
                    </div>
                  ))}
                </div>
                <Link
                  href="/processo"
                  className="relative mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-white hover:text-accent"
                >
                  Conheça o processo completo
                  <FiArrowRight aria-hidden />
                </Link>
              </div>

              <div className="relative min-h-[220px] flex-1 overflow-hidden border border-border">
                <UnsplashImage
                  photo="blueprintsTable"
                  alt="Projetos técnicos e pranchetas de engenharia sobre a mesa"
                  fill
                  sourceWidth={1200}
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 border border-border bg-white/95 px-4 py-2 shadow-sm">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-success" />
                  <span className="font-mono text-xs font-medium text-primary">{site.crea} ATIVO</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Projetos em destaque */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Portfólio" title="Alguns projetos que já entregamos" />
            <Button href="/projetos" variant="outline" icon={<FiArrowRight aria-hidden />}>
              Ver todos os projetos
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROJECTS.slice(0, 3).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* Segmentos */}
      <section className="border-y border-border bg-surface-alt py-20 sm:py-24">
        <Container>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Segmentos" title="Atendemos quem constrói e quem opera" />
            <Button href="/segmentos" variant="outline" icon={<FiArrowRight aria-hidden />}>
              Ver segmentos
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SEGMENTS.slice(0, 3).map((segment) => (
              <SegmentCard key={segment.slug} segment={segment} />
            ))}
          </div>
        </Container>
      </section>

      {/* Prova social */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Prova social" title="O que dizem nossos clientes" align="center" className="mx-auto" />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((testimonial) => (
              <figure
                key={testimonial.author}
                className="flex flex-col justify-between border border-border bg-white p-8"
              >
                <blockquote className="text-sm leading-relaxed text-ink-muted">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-heading text-sm font-bold text-primary">{testimonial.author}</p>
                  <p className="text-xs text-secondary">{testimonial.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Blog */}
      <section className="border-y border-border bg-surface-alt py-20 sm:py-24">
        <Container>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Blog" title="Conteúdo técnico para quem toma decisão" />
            <Button href="/blog" variant="outline" icon={<FiArrowRight aria-hidden />}>
              Ir para o blog
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>

      {/* CTA final */}
      <section className="relative overflow-hidden bg-primary-dark py-20">
        <div
          aria-hidden
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <Container className="relative flex flex-col items-center justify-between gap-10 text-center md:flex-row md:text-left">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              Tem um projeto em mente? Vamos conversar.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Envie o escopo, mesmo que ainda esteja no rascunho. Você recebe uma primeira orientação técnica sem
              compromisso.
            </p>
          </div>
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <Button href="/contato" size="lg">
              Solicitar Orçamento
            </Button>
            <Button href={site.whatsappHref} variant="whatsapp" size="lg" icon={<FaWhatsapp aria-hidden />} iconPosition="left">
              Falar no WhatsApp
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
