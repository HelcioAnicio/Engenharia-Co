import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Termos de Uso | ${site.name}`,
  description: "Condições de uso do site institucional da " + site.name + ".",
  path: "/termos-de-uso",
});

export default function TermosDeUsoPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Termos de Uso" }]} />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h1 className="font-heading text-3xl font-bold text-primary sm:text-4xl">Termos de Uso</h1>
            <p className="mt-4 text-xs text-secondary">Última atualização: {new Date().toLocaleDateString("pt-BR")}</p>

            <div className="mt-8 border-l-2 border-accent bg-surface-alt p-5 text-sm leading-relaxed text-ink-muted">
              Este texto é um rascunho de estrutura e precisa de revisão jurídica antes de publicação definitiva.
            </div>

            <div className="mt-10 flex flex-col gap-8 text-base leading-relaxed text-ink-muted">
              <section>
                <h2 className="mb-2 font-heading text-lg font-bold text-primary">1. Aceitação dos termos</h2>
                <p>
                  Ao acessar e utilizar este site, você concorda com estes Termos de Uso e com nossa{" "}
                  <a href="/politica-de-privacidade" className="text-primary underline hover:text-accent-dark">
                    Política de Privacidade
                  </a>
                  . Caso não concorde, recomendamos que não utilize o site.
                </p>
              </section>
              <section>
                <h2 className="mb-2 font-heading text-lg font-bold text-primary">2. Uso do site</h2>
                <p>
                  O conteúdo deste site tem caráter informativo institucional. As informações sobre serviços, prazos
                  e valores mencionadas no site são gerais e não substituem uma proposta técnica formal, elaborada
                  após análise do escopo do seu projeto.
                </p>
              </section>
              <section>
                <h2 className="mb-2 font-heading text-lg font-bold text-primary">3. Propriedade intelectual</h2>
                <p>
                  Textos, imagens, marca e demais conteúdos deste site são de propriedade da {site.name} ou de
                  terceiros licenciantes, sendo vedada a reprodução total ou parcial sem autorização prévia.
                </p>
              </section>
              <section>
                <h2 className="mb-2 font-heading text-lg font-bold text-primary">4. Limitação de responsabilidade</h2>
                <p>
                  Empregamos esforços razoáveis para manter as informações deste site atualizadas e corretas, mas não
                  garantimos ausência de erros ou interrupções. A {site.name} não se responsabiliza por decisões
                  tomadas exclusivamente com base no conteúdo informativo do site, sem a devida análise técnica
                  formal do projeto.
                </p>
              </section>
              <section>
                <h2 className="mb-2 font-heading text-lg font-bold text-primary">5. Foro</h2>
                <p>
                  Fica eleito o foro da comarca de {site.city} – {site.state} para dirimir quaisquer controvérsias
                  decorrentes destes Termos de Uso, com renúncia a qualquer outro, por mais privilegiado que seja.
                </p>
              </section>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
