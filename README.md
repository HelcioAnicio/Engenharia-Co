# Engenharia & Co — Site Institucional

Site institucional em Next.js (App Router) + TypeScript + Tailwind CSS v4, com imagens do Unsplash e ícones do
[react-icons](https://react-icons.github.io/react-icons/). Estrutura de conteúdo baseada no deck institucional da
empresa de engenharia (Home, Sobre, Áreas de Atuação, Segmentos, Projetos, Processo, Blog, Contato, Trabalhe
Conosco e páginas legais).

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Configuração do formulário de contato

Os formulários de **Contato** e **Trabalhe Conosco** usam o [Web3Forms](https://web3forms.com) (gratuito, sem
backend próprio) para enviar e-mail de notificação, com honeypot anti-spam.

1. Crie uma chave de acesso gratuita em [web3forms.com](https://web3forms.com).
2. Copie `.env.example` para `.env.local` e preencha `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.
3. Reinicie o servidor de desenvolvimento.

Sem a chave configurada, os formulários continuam funcionando na interface, mas exibem uma mensagem avisando que o
envio ainda não está ativo — ideal para revisar o site antes de configurar o serviço definitivo.

## Dados a substituir antes de publicar

Todos os dados institucionais (nome da empresa, CREA, CNPJ, endereço, telefone, e-mail, redes sociais, estatísticas
da home) estão centralizados em `src/data/site.ts`. Foto da equipe, cases de projeto e conteúdo do blog estão em
`src/data/team.ts`, `src/data/projects.ts` e `src/data/blog.ts` — todos com dados de exemplo, prontos para serem
substituídos pelos dados reais do cliente.

As páginas de `/politica-de-privacidade` e `/termos-de-uso` são rascunhos de estrutura e **precisam de revisão
jurídica** antes da publicação, conforme observado no próprio conteúdo das páginas.

## Imagens do Unsplash

As imagens usam fotos públicas do Unsplash referenciadas por ID em `src/data/images.ts`, servidas diretamente via
`images.unsplash.com` (sem necessidade de chave de API). O componente `src/components/ui/UnsplashImage.tsx` faz
fallback automático para um placeholder caso alguma foto específica não possa ser carregada. Recomendamos substituir
essas imagens por fotos reais da equipe e das obras do cliente assim que disponíveis.

## Stack

- [Next.js](https://nextjs.org) (App Router, TypeScript)
- [Tailwind CSS v4](https://tailwindcss.com)
- [react-icons](https://react-icons.github.io/react-icons/)
- Metadados de SEO por página, `sitemap.xml`, `robots.txt` e JSON-LD (`Organization`, `ProfessionalService`,
  `Article`, `BreadcrumbList`)

## Build de produção

```bash
npm run build
npm start
```

---

Desenvolvido por CodandoIdeias.
