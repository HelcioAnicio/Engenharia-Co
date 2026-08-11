import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SegmentCard } from "@/components/ui/SegmentCard";
import { SEGMENTS } from "@/data/segments";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Segmentos Atendidos | Engenharia para Indústria, Comércio e Obras — ${site.name}`,
  description: "Conheça os segmentos que atendemos: industrial, comercial, residencial, setor público e agroindústria.",
  path: "/segmentos",
});

export default function SegmentosPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Segmentos" }]} />

      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Para quem trabalhamos
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Cada segmento tem exigência normativa e operacional própria. Conhecemos as de vocês.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SEGMENTS.map((segment) => (
              <SegmentCard key={segment.slug} segment={segment} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-surface-alt py-16 text-center sm:py-20">
        <Container>
          <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
            Seu segmento não está aqui?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
            Fale com a gente — atendemos outros segmentos mediante análise técnica do escopo.
          </p>
          <div className="mt-8">
            <Button href="/contato" size="lg">
              Fale com a gente
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
