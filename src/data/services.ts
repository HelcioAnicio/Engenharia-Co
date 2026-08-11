import type { UnsplashKey } from "./images";

export type ServiceFaq = { question: string; answer: string };

export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  intro: string;
  icon: "drafting" | "clipboard" | "hardhat";
  image: UnsplashKey;
  deliverables: string[];
  steps: { title: string; description: string }[];
  standards: string;
  faqs: ServiceFaq[];
  seoTitle: string;
  seoDescription: string;
};

export const SERVICES: Service[] = [
  {
    slug: "projetos",
    name: "Projetos de Engenharia",
    shortDescription:
      "Projetos executivos, estruturais e complementares prontos para aprovação e execução, com compatibilização entre disciplinas.",
    intro:
      "Projetos executivos e complementares prontos para aprovação e obra, com compatibilização entre disciplinas para evitar retrabalho e surpresa no canteiro.",
    icon: "drafting",
    image: "blueprintsTable",
    deliverables: [
      "Projeto arquitetônico/estrutural executivo",
      "Projetos complementares (elétrico, hidrossanitário, SPDA, prevenção e combate a incêndio)",
      "Compatibilização de projetos entre disciplinas",
      "Detalhamento e memorial de cálculo",
      "ART registrada em toda entrega",
    ],
    steps: [
      {
        title: "Levantamento de requisitos",
        description:
          "Análise do terreno ou estrutura existente, do programa de necessidades e das exigências legais aplicáveis.",
      },
      {
        title: "Anteprojeto para validação",
        description:
          "Concepção inicial apresentada para ajustes antes do detalhamento executivo, evitando retrabalho posterior.",
      },
      {
        title: "Projeto executivo detalhado",
        description:
          "Desenhos, memoriais e especificações completas, compatibilizados entre todas as disciplinas envolvidas.",
      },
      {
        title: "Entrega documental e suporte",
        description:
          "Documentação completa, ART registrada e acompanhamento técnico até a aprovação do projeto.",
      },
    ],
    standards:
      "Todos os projetos seguem as normas ABNT aplicáveis (NBR 6118, NBR 5410, NBR 9077, entre outras conforme a disciplina) e as exigências da prefeitura e demais órgãos competentes.",
    faqs: [
      {
        question: "Vocês acompanham a aprovação na prefeitura?",
        answer: "Sim, damos suporte técnico até a aprovação do projeto junto ao órgão competente.",
      },
      {
        question: "Em quanto tempo o projeto fica pronto?",
        answer:
          "Depende do escopo e da complexidade; definimos o prazo já na proposta técnica e cumprimos o que foi combinado.",
      },
      {
        question: "A ART está inclusa?",
        answer: "Sim, toda entrega sai com Anotação de Responsabilidade Técnica (ART) registrada.",
      },
      {
        question: "Vocês fazem a compatibilização entre as disciplinas?",
        answer:
          "Sim. Compatibilizamos estrutural, elétrico, hidrossanitário e demais complementares para evitar conflitos e retrabalho na obra.",
      },
    ],
    seoTitle: "Projetos de Engenharia em Caxias do Sul | Engenharia & Co",
    seoDescription:
      "Projetos executivos e complementares com compatibilização e ART. Prontos para aprovação e obra. Peça um orçamento.",
  },
  {
    slug: "consultoria-e-laudos",
    name: "Consultoria e Laudos Técnicos",
    shortDescription:
      "Laudos, pareceres e vistorias com validade legal para regularização, perícia e tomada de decisão.",
    intro:
      "Laudos, pareceres técnicos e vistorias com validade legal para regularização de imóveis, perícia judicial e tomada de decisão com segurança.",
    icon: "clipboard",
    image: "engineerOnSite",
    deliverables: [
      "Laudo de vistoria e inspeção predial",
      "Parecer técnico e laudo de estabilidade",
      "Perícia de engenharia judicial e extrajudicial",
      "Due diligence técnica para aquisição de imóveis",
      "ART registrada em toda entrega",
    ],
    steps: [
      {
        title: "Levantamento de requisitos",
        description:
          "Entendimento do objetivo do laudo — regularização, perícia, due diligence — e do escopo necessário.",
      },
      {
        title: "Vistoria técnica in loco",
        description:
          "Inspeção detalhada da edificação ou estrutura, com registro fotográfico e coleta de dados.",
      },
      {
        title: "Análise e elaboração do laudo",
        description:
          "Cruzamento dos dados coletados com as normas técnicas aplicáveis e elaboração do parecer.",
      },
      {
        title: "Entrega documental e suporte",
        description:
          "Laudo completo com ART registrada e suporte para uso do documento perante terceiros.",
      },
    ],
    standards:
      "Laudos e perícias seguem a NBR 13752 (inspeção predial), NBR 16747 (vistoria), NBR 14653 (avaliações) e demais normas ABNT aplicáveis ao objeto do laudo.",
    faqs: [
      {
        question: "O laudo tem validade jurídica?",
        answer:
          "Sim, é assinado por engenheiro habilitado com ART registrada, tendo validade legal para uso judicial e extrajudicial.",
      },
      {
        question: "Quanto tempo leva uma vistoria e o laudo?",
        answer:
          "A vistoria costuma ser rápida; o prazo de entrega do laudo depende da complexidade e é informado na proposta técnica.",
      },
      {
        question: "Vocês atuam como peritos judiciais?",
        answer: "Sim, realizamos perícias de engenharia designadas por juízo e assistência técnica às partes.",
      },
      {
        question: "A ART está inclusa?",
        answer: "Sim, toda entrega sai com ART registrada.",
      },
    ],
    seoTitle: "Laudos e Consultoria Técnica em Caxias do Sul | Engenharia & Co",
    seoDescription:
      "Laudos, pareceres e perícias de engenharia com validade legal para regularização e decisão. Peça um orçamento.",
  },
  {
    slug: "gerenciamento-de-obras",
    name: "Gerenciamento de Obras",
    shortDescription:
      "Planejamento, controle de prazos e custos e fiscalização técnica para a obra sair como projetada.",
    intro:
      "Planejamento, controle de prazos e custos e fiscalização técnica para que a obra saia do papel exatamente como foi projetada.",
    icon: "hardhat",
    image: "craneConstruction",
    deliverables: [
      "Planejamento físico e financeiro da obra",
      "Fiscalização técnica de execução",
      "Controle de cronograma e custos",
      "Gestão de fornecedores e empreiteiros",
      "Relatórios periódicos de andamento com ART registrada",
    ],
    steps: [
      {
        title: "Diagnóstico e planejamento",
        description:
          "Análise do projeto executivo e elaboração do cronograma físico e financeiro da obra.",
      },
      {
        title: "Estruturação da fiscalização",
        description:
          "Definição de marcos de controle, indicadores e rotina de acompanhamento em campo.",
      },
      {
        title: "Execução acompanhada",
        description:
          "Fiscalização técnica periódica, controle de qualidade e gestão de fornecedores durante a obra.",
      },
      {
        title: "Entrega e relatório final",
        description:
          "Relatório de encerramento, documentação as built e ART registrada.",
      },
    ],
    standards:
      "O gerenciamento segue as boas práticas do PMBOK aplicadas à construção civil e as normas ABNT de segurança e execução de obras (NR-18 e correlatas).",
    faqs: [
      {
        question: "Vocês substituem a construtora?",
        answer:
          "Não. Atuamos como representante técnico do contratante, fiscalizando a execução realizada pela construtora ou empreiteiros.",
      },
      {
        question: "Como funciona o controle de custos?",
        answer:
          "Acompanhamos o orçamento aprovado frente ao realizado, com relatórios periódicos e alertas de desvio.",
      },
      {
        question: "Vocês emitem relatórios de andamento?",
        answer: "Sim, com periodicidade definida na proposta, incluindo fotos, cronograma e apontamentos técnicos.",
      },
      {
        question: "A ART está inclusa?",
        answer: "Sim, toda entrega sai com ART registrada.",
      },
    ],
    seoTitle: "Gerenciamento de Obras em Caxias do Sul | Engenharia & Co",
    seoDescription:
      "Planejamento, controle de prazos e custos e fiscalização técnica de obras. Peça um orçamento.",
  },
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}
