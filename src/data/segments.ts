import type { UnsplashKey } from "./images";

export type Segment = {
  slug: string;
  name: string;
  description: string;
  image: UnsplashKey;
};

export const SEGMENTS: Segment[] = [
  {
    slug: "industrial",
    name: "Industrial",
    description:
      "Projetos e laudos para plantas fabris, galpões e áreas produtivas, com atenção às Normas Regulamentadoras (NRs) e à continuidade operacional.",
    image: "industrialPlant",
  },
  {
    slug: "comercial-e-corporativo",
    name: "Comercial e corporativo",
    description:
      "Retail, escritórios e edifícios comerciais — projetos e gerenciamento com foco em prazo de abertura e experiência do usuário final.",
    image: "officeTower",
  },
  {
    slug: "residencial-e-multifamiliar",
    name: "Residencial e multifamiliar",
    description:
      "Projetos executivos e estruturais para construtoras e incorporadoras, prontos para aprovação e execução em escala.",
    image: "residentialBuilding",
  },
  {
    slug: "setor-publico",
    name: "Setor público",
    description:
      "Projetos e laudos com foco em conformidade normativa e prestação de contas, atendendo aos requisitos de órgãos públicos.",
    image: "buildingFacade",
  },
  {
    slug: "agroindustria",
    name: "Agroindústria",
    description:
      "Estruturas rurais, silos, galpões de armazenagem e instalações produtivas para o agronegócio, com laudos e projetos específicos.",
    image: "ruralStructure",
  },
];
