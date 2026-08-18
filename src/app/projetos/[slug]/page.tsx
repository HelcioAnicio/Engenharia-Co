import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { UnsplashImage } from "@/components/ui/UnsplashImage";
import { JsonLd } from "@/components/ui/JsonLd";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return buildMetadata({
    title: `${project.title} em ${project.location} | Case ${site.name}`,
    description: `Como entregamos ${project.title.toLowerCase()} para o segmento ${project.segment.toLowerCase()} em ${project.location}. Veja o desafio, a solução e o resultado.`,
    path: `/projetos/${project.slug}`,
  });
}

export default async function ProjectCasePage(props: PageProps<"/projetos/[slug]">) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: site.siteUrl },
      { "@type": "ListItem", position: 2, name: "Projetos", item: `${site.siteUrl}/projetos` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${site.siteUrl}/projetos/${project.slug}` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <Breadcrumbs
        items={[{ label: "Início", href: "/" }, { label: "Projetos", href: "/projetos" }, { label: project.title }]}
      />

      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-secondary">{project.segment}</p>
            <h1 className="font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">
              {project.title}
            </h1>
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-muted">
              <div className="flex gap-2">
                <dt className="font-bold text-primary">Cliente:</dt>
                <dd>{project.client}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-bold text-primary">Local:</dt>
                <dd>{project.location}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-bold text-primary">Ano:</dt>
                <dd>{project.year}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-bold text-primary">Serviço:</dt>
                <dd>{project.serviceType}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {project.gallery.map((photo, index) => (
              <div
                key={photo + index}
                className={`relative h-64 overflow-hidden border border-border ${index === 0 ? "sm:col-span-2 sm:h-96" : ""}`}
              >
                <UnsplashImage
                  photo={photo}
                  alt={`${project.title}, imagem ${index + 1}`}
                  fill
                  sourceWidth={1000}
                  sizes={index === 0 ? "(min-width: 640px) 66vw, 100vw" : "(min-width: 640px) 33vw, 100vw"}
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-10">
            <div>
              <h2 className="mb-3 font-heading text-xl font-bold text-primary">O desafio</h2>
              <p className="text-base leading-relaxed text-ink-muted">{project.challenge}</p>
            </div>
            <div>
              <h2 className="mb-3 font-heading text-xl font-bold text-primary">A solução</h2>
              <p className="text-base leading-relaxed text-ink-muted">{project.solution}</p>
            </div>
            <div>
              <h2 className="mb-3 font-heading text-xl font-bold text-primary">O resultado</h2>
              <p className="text-base leading-relaxed text-ink-muted">{project.result}</p>
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-6">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-lg font-bold text-primary">{metric.value}</p>
                    <p className="text-xs uppercase tracking-wide text-secondary">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {project.testimonial && (
              <figure className="border-l-2 border-accent bg-surface-alt p-6">
                <blockquote className="text-base italic leading-relaxed text-ink-muted">
                  &ldquo;{project.testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-bold text-primary">{project.testimonial.author}</span>
                  <span className="text-secondary">, {project.testimonial.role}</span>
                </figcaption>
              </figure>
            )}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-surface-alt py-16 text-center sm:py-20">
        <Container>
          <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
            Tem um projeto parecido?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
            Fale com a gente e receba uma primeira orientação técnica sem compromisso.
          </p>
          <div className="mt-8">
            <Button href="/contato" size="lg" icon={<FiArrowRight aria-hidden />}>
              Fale com a gente
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
