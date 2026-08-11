import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BlogFilterGrid } from "@/components/blog/BlogFilterGrid";
import { BLOG_POSTS } from "@/data/blog";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Blog de Engenharia | Normas, Projetos e Obras — ${site.name}`,
  description: "Conteúdo técnico sobre projetos, ART, normas ABNT, laudos e gestão de obras. Direto ao ponto, por quem faz engenharia.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Blog" }]} />

      <section className="border-b border-border py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Blog {site.shortName} — Engenharia na prática
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Conteúdo técnico direto ao ponto sobre projetos, normas e obras — para quem contrata engenharia e para
              quem é da área.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <BlogFilterGrid posts={[...BLOG_POSTS]} />
        </Container>
      </section>
    </>
  );
}
