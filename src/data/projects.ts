import type { UnsplashKey } from "./images";

export type ProjectCase = {
  slug: string;
  title: string;
  client: string;
  location: string;
  year: string;
  serviceType: "Projetos" | "Laudos" | "Gerenciamento";
  segment: string;
  summary: string;
  image: UnsplashKey;
  gallery: UnsplashKey[];
  challenge: string;
  solution: string;
  result: string;
  metrics: { label: string; value: string }[];
  testimonial?: { quote: string; author: string; role: string };
};

export const PROJECTS: ProjectCase[] = [
  {
    slug: "centro-distribuicao-logistico-caxias",
    title: "Centro de Distribuição Logístico",
    client: "Operador logístico regional",
    location: "Caxias do Sul – RS",
    year: "2024",
    serviceType: "Gerenciamento",
    segment: "Industrial",
    summary:
      "Projeto estrutural e gerenciamento de obra para centro de distribuição de 45.000 m², com estrutura mista de aço e concreto moldado em fábrica.",
    image: "craneConstruction",
    gallery: ["craneConstruction", "steelStructure", "warehouseInterior"],
    challenge:
      "O cliente precisava colocar em operação um centro de distribuição de grande porte em uma janela de tempo apertada, ditada por contratos comerciais já assinados. O terreno exigia terraplenagem significativa e a estrutura precisava suportar racks de armazenagem de alta capacidade sem comprometer o cronograma.",
    solution:
      "Desenvolvemos o projeto estrutural em sistema misto (aço e concreto moldado em fábrica), compatibilizado com os projetos complementares de instalações elétricas, prevenção e combate a incêndio e drenagem pluvial. Assumimos o gerenciamento da obra, com fiscalização técnica semanal, controle de cronograma físico e financeiro e coordenação direta com os empreiteiros de estrutura e cobertura.",
    result:
      "A obra foi entregue dentro do prazo contratual, com 100% de conformidade nas vistorias dos órgãos de segurança contra incêndio. O acompanhamento técnico evitou dois retrabalhos identificados ainda na fase de projeto, reduzindo o risco de atraso na entrega final.",
    metrics: [
      { label: "Área construída", value: "45.000 m²" },
      { label: "Prazo de execução", value: "14 meses" },
      { label: "Desvio de cronograma", value: "0%" },
    ],
    testimonial: {
      quote:
        "A equipe da Engenharia & Co acompanhou cada etapa da obra de perto. Tivemos visibilidade real do andamento e nenhuma surpresa na entrega.",
      author: "Diretor de Operações",
      role: "Operador logístico regional",
    },
  },
  {
    slug: "torre-corporativa-porto-alegre",
    title: "Torre Corporativa — Compatibilização e Reforço Estrutural",
    client: "Incorporadora comercial",
    location: "Porto Alegre – RS",
    year: "2023",
    serviceType: "Projetos",
    segment: "Comercial e corporativo",
    summary:
      "Compatibilização de projetos de todas as disciplinas e projeto de reforço estrutural para edifício comercial de 22 pavimentos.",
    image: "officeTower",
    gallery: ["officeTower", "buildingFacade", "concreteStructure"],
    challenge:
      "O edifício, já em fase avançada de projeto, apresentava conflitos entre as disciplinas elétrica, hidrossanitária e de climatização, identificados apenas quando parte da estrutura já estava definida. Era necessário resolver as interferências sem redesenhar o projeto estrutural do zero.",
    solution:
      "Realizamos a compatibilização completa entre as oito disciplinas do projeto, identificando e resolvendo os pontos de conflito com o mínimo de alteração estrutural possível. Onde a compatibilização exigiu reforço pontual, desenvolvemos o projeto de reforço com memorial de cálculo detalhado, validado antes da liberação para execução.",
    result:
      "A compatibilização eliminou 34 interferências entre disciplinas antes do início da obra, evitando retrabalho estimado em semanas de cronograma. O projeto de reforço foi aprovado sem exigências adicionais do órgão fiscalizador.",
    metrics: [
      { label: "Disciplinas compatibilizadas", value: "8" },
      { label: "Interferências resolvidas", value: "34" },
      { label: "Status", value: "Entregue" },
    ],
  },
  {
    slug: "contencao-terraplenagem-bento-goncalves",
    title: "Contenção e Terraplenagem em Terreno Declivoso",
    client: "Incorporadora residencial",
    location: "Bento Gonçalves – RS",
    year: "2023",
    serviceType: "Laudos",
    segment: "Residencial e multifamiliar",
    summary:
      "Laudo geotécnico e projeto de contenção em gabião e solo grampeado para loteamento de alto padrão em terreno com grande declividade.",
    image: "ruralStructure",
    gallery: ["ruralStructure", "concreteStructure", "engineerOnSite"],
    challenge:
      "O terreno destinado ao loteamento apresentava desnível acentuado, com histórico de erosão em períodos de chuva intensa. Sem um estudo geotécnico adequado, o risco de instabilidade do talude inviabilizaria a aprovação do projeto pela prefeitura.",
    solution:
      "Conduzimos a investigação geotécnica do terreno, com sondagens e ensaios de caracterização do solo, e elaboramos o laudo técnico com as recomendações de contenção. A partir do laudo, desenvolvemos o projeto executivo de contenção combinando gabião e solo grampeado, adequado à declividade e ao tipo de solo identificado.",
    result:
      "O projeto de contenção foi aprovado na primeira submissão junto ao órgão ambiental e à prefeitura. A solução técnica permitiu o aproveitamento de 100% da área originalmente prevista no loteamento, sem necessidade de redução do número de lotes.",
    metrics: [
      { label: "Volume de terraplenagem", value: "120.000 m³" },
      { label: "ART", value: "Emitida" },
      { label: "Aprovação", value: "1ª submissão" },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}
