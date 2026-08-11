// Dados institucionais do cliente.
// Substitua estes valores pelos dados reais antes de publicar o site.
export const site = {
  name: "Engenharia & Co",
  shortName: "Engenharia & Co",
  tagline: "Projetos e consultoria de engenharia com responsabilidade técnica.",
  foundedYear: 2011,
  city: "Caxias do Sul",
  state: "RS",
  region: "Serra Gaúcha",
  crea: "CREA-RS nº 123456",
  cnpj: "00.000.000/0001-00",
  phoneDisplay: "(54) 3000-0000",
  phoneHref: "+555430000000",
  whatsappDisplay: "(54) 99000-0000",
  whatsappHref: "https://wa.me/5554990000000",
  whatsappNumber: "5554990000000",
  email: "contato@engenhariaeco.com.br",
  dpoEmail: "privacidade@engenhariaeco.com.br",
  address: {
    street: "Rua Engenheiro Zeferino Costa, 450 – sala 302",
    district: "Bairro Exposição",
    cityState: "Caxias do Sul – RS",
    zip: "95020-472",
  },
  hours: "Seg–Sex, 8h–18h",
  social: {
    linkedin: "https://www.linkedin.com/company/engenharia-co",
    instagram: "https://www.instagram.com/engenhariaco",
  },
  stats: {
    projects: "+120",
    years: "15",
    worksValue: "R$ 50 mi",
    artCoverage: "100%",
  },
  developedBy: "CodandoIdeias",
  siteUrl: "https://www.engenhariaeco.com.br",
} as const;

export const NAV_LINKS = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  {
    label: "Áreas de Atuação",
    href: "/areas-de-atuacao",
    children: [
      { label: "Visão geral", href: "/areas-de-atuacao" },
      { label: "Projetos de Engenharia", href: "/areas-de-atuacao/projetos" },
      {
        label: "Consultoria e Laudos",
        href: "/areas-de-atuacao/consultoria-e-laudos",
      },
      {
        label: "Gerenciamento de Obras",
        href: "/areas-de-atuacao/gerenciamento-de-obras",
      },
    ],
  },
  { label: "Projetos", href: "/projetos" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contato" },
] as const;

export const FOOTER_NAV = {
  institucional: [
    { label: "Sobre", href: "/sobre" },
    { label: "Áreas de Atuação", href: "/areas-de-atuacao" },
    { label: "Projetos", href: "/projetos" },
    { label: "Blog", href: "/blog" },
    { label: "Contato", href: "/contato" },
    { label: "Trabalhe Conosco", href: "/trabalhe-conosco" },
  ],
  areas: [
    { label: "Projetos", href: "/areas-de-atuacao/projetos" },
    { label: "Consultoria e Laudos", href: "/areas-de-atuacao/consultoria-e-laudos" },
    { label: "Gerenciamento de Obras", href: "/areas-de-atuacao/gerenciamento-de-obras" },
  ],
  legal: [
    { label: "Política de Privacidade", href: "/politica-de-privacidade" },
    { label: "Termos de Uso", href: "/termos-de-uso" },
  ],
} as const;
