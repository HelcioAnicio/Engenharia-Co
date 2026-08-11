import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Política de Privacidade | ${site.name}`,
  description: "Como a coletamos, usamos e protegemos os dados pessoais tratados neste site, em conformidade com a LGPD.",
  path: "/politica-de-privacidade",
});

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Política de Privacidade" }]} />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h1 className="font-heading text-3xl font-bold text-primary sm:text-4xl">Política de Privacidade</h1>
            <p className="mt-4 text-xs text-secondary">Última atualização: {new Date().toLocaleDateString("pt-BR")}</p>

            <div className="mt-8 border-l-2 border-accent bg-surface-alt p-5 text-sm leading-relaxed text-ink-muted">
              Este texto é um rascunho de estrutura em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei
              nº 13.709/2018) e precisa de revisão jurídica antes de publicação definitiva.
            </div>

            <div className="mt-10 flex flex-col gap-8 text-base leading-relaxed text-ink-muted">
              <section>
                <h2 className="mb-2 font-heading text-lg font-bold text-primary">1. Quais dados coletamos</h2>
                <p>
                  Coletamos os dados fornecidos voluntariamente em nossos formulários de contato, orçamento e
                  trabalhe conosco (nome, e-mail, telefone, empresa e informações do projeto), além de dados de
                  navegação coletados por cookies e ferramentas de análise de uso do site.
                </p>
              </section>
              <section>
                <h2 className="mb-2 font-heading text-lg font-bold text-primary">2. Finalidade do uso</h2>
                <p>
                  Utilizamos os dados coletados para responder solicitações de orçamento e contato, elaborar
                  propostas técnicas, dar andamento a processos seletivos e melhorar a experiência de navegação no
                  site.
                </p>
              </section>
              <section>
                <h2 className="mb-2 font-heading text-lg font-bold text-primary">3. Compartilhamento de dados</h2>
                <p>
                  Não vendemos ou comercializamos dados pessoais. Dados podem ser compartilhados com prestadores de
                  serviço estritamente necessários à operação do site e ao atendimento (por exemplo, ferramentas de
                  envio de formulário), sempre sob obrigação de confidencialidade.
                </p>
              </section>
              <section>
                <h2 className="mb-2 font-heading text-lg font-bold text-primary">4. Direitos do titular</h2>
                <p>
                  Nos termos da LGPD, você pode solicitar a qualquer momento a confirmação da existência de
                  tratamento, acesso, correção, anonimização, portabilidade ou eliminação dos seus dados pessoais,
                  bem como revogar o consentimento dado.
                </p>
              </section>
              <section>
                <h2 className="mb-2 font-heading text-lg font-bold text-primary">5. Base legal e retenção</h2>
                <p>
                  O tratamento de dados coletados por meio dos formulários deste site tem como base legal o
                  consentimento do titular e a execução de procedimentos preliminares relacionados a um possível
                  contrato. Os dados são mantidos pelo período necessário às finalidades descritas ou conforme
                  exigido por obrigação legal.
                </p>
              </section>
              <section>
                <h2 className="mb-2 font-heading text-lg font-bold text-primary">6. Contato do encarregado (DPO)</h2>
                <p>
                  Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato pelo e-mail{" "}
                  <a href={`mailto:${site.dpoEmail}`} className="text-primary underline hover:text-accent-dark">
                    {site.dpoEmail}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
