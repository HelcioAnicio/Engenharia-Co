import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { UnsplashImage } from "@/components/ui/UnsplashImage";
import { JsonLd } from "@/components/ui/JsonLd";
import { PostCard } from "@/components/blog/PostCard";
import { BLOG_POSTS, getPostBySlug } from "@/data/blog";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: `${post.title} | ${site.name}`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

function formatDate(dateStr: string) {
  return new Date(`${dateStr}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.category === post.category && p.slug !== post.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.siteUrl}/blog/${post.slug}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: site.siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${site.siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${site.siteUrl}/blog/${post.slug}` },
    ],
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />

      <article>
        <section className="border-b border-border py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-3xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-accent-dark">{post.category}</p>
              <h1 className="font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl">{post.title}</h1>
              <p className="mt-4 text-xs text-secondary">
                {formatDate(post.date)} · {post.readingTime} de leitura
              </p>
            </div>
          </Container>
        </section>

        <section className="py-4 sm:py-8">
          <Container>
            <div className="relative mx-auto h-72 max-w-3xl overflow-hidden border border-border sm:h-96">
              <UnsplashImage
                photo={post.image}
                alt={post.title}
                fill
                sourceWidth={1400}
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            </div>
          </Container>
        </section>

        <section className="py-10 sm:py-14">
          <Container>
            <div className="mx-auto max-w-3xl">
              <p className="text-lg leading-relaxed text-ink-muted">{post.intro}</p>

              {post.sections.map((section, index) => (
                <div key={section.heading ?? index} className="mt-10">
                  {section.heading && (
                    <h2 className="mb-3 font-heading text-xl font-bold text-primary">{section.heading}</h2>
                  )}
                  {section.paragraphs?.map((paragraph, pIndex) => (
                    <p key={pIndex} className="mb-4 text-base leading-relaxed text-ink-muted">
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="flex flex-col gap-3">
                      {section.list.map((item) => {
                        const [label, ...restParts] = item.split(". ");
                        const rest = restParts.join(". ");
                        return (
                          <li key={item} className="flex gap-2 text-base leading-relaxed text-ink-muted">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                            <span>
                              {rest ? (
                                <>
                                  <strong className="text-primary">{label}.</strong> {rest}
                                </>
                              ) : (
                                item
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ))}

              <div className="mt-10 border-t border-border pt-8">
                <h2 className="mb-3 font-heading text-xl font-bold text-primary">Resumo</h2>
                <p className="text-base leading-relaxed text-ink-muted">{post.summary}</p>
              </div>

              <div className="mt-10 border-l-2 border-accent bg-surface-alt p-6">
                <p className="text-base leading-relaxed text-ink-muted">
                  <strong className="text-primary">Precisa de um projeto com responsabilidade técnica de verdade?</strong>{" "}
                  Fale com a gente e receba uma orientação inicial sem compromisso.
                </p>
                <div className="mt-5">
                  <Button href="/contato">Fale com a gente</Button>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {related.length > 0 && (
          <section className="border-t border-border bg-surface-alt py-16 sm:py-20">
            <Container>
              <h2 className="mb-8 font-heading text-2xl font-bold text-primary">Continue lendo</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {related.map((relatedPost) => (
                  <PostCard key={relatedPost.slug} post={relatedPost} />
                ))}
              </div>
            </Container>
          </section>
        )}
      </article>
    </>
  );
}
