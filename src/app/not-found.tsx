import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center py-24">
      <Container className="text-center">
        <p className="mb-3 font-mono text-sm font-bold uppercase tracking-widest text-accent-dark">Erro 404</p>
        <h1 className="font-heading text-3xl font-bold text-primary sm:text-4xl">
          Essa página não foi encontrada
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-muted">
          O endereço pode ter mudado ou o conteúdo não existe mais. Volte para a página inicial ou fale com a gente.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button href="/">Voltar para o início</Button>
          <Button href="/contato" variant="outline">
            Falar com a gente
          </Button>
        </div>
      </Container>
    </section>
  );
}
