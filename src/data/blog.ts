import type { UnsplashKey } from "./images";

export type BlogCategory =
  | "Normas e Conformidade"
  | "Projetos"
  | "Obras e Gestão"
  | "Laudos e Perícia"
  | "Bastidores";

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Normas e Conformidade",
  "Projetos",
  "Obras e Gestão",
  "Laudos e Perícia",
  "Bastidores",
];

export type ContentSection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  readingTime: string;
  date: string;
  image: UnsplashKey;
  keyword: string;
  intro: string;
  sections: ContentSection[];
  summary: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "o-que-e-art-engenharia",
    title: "O que é ART e por que todo projeto de engenharia precisa de uma",
    category: "Normas e Conformidade",
    excerpt: "Explica ART, quando é obrigatória e o risco de contratar sem.",
    readingTime: "4 min",
    date: "2026-02-10",
    image: "drafting",
    keyword: "o que é ART engenharia",
    intro:
      "Se você vai contratar um projeto de engenharia, existe uma sigla de três letras que precisa aparecer no contrato: ART. Ela é a diferença entre ter um documento com respaldo legal e ter um desenho bonito sem valor nenhum perante os órgãos públicos. Neste texto, explicamos o que é, quando é obrigatória e por que contratar sem ela é um risco que não vale a pena correr.",
    sections: [
      {
        heading: "O que é a ART",
        paragraphs: [
          "ART é a Anotação de Responsabilidade Técnica. Na prática, é o registro, feito junto ao CREA, que vincula um serviço técnico de engenharia a um profissional habilitado. É esse documento que diz, oficialmente, quem se responsabiliza pelo projeto, pela obra ou pelo laudo. Sem ele, não há responsável técnico formal — e isso muda tudo.",
        ],
      },
      {
        heading: "Quando a ART é obrigatória",
        paragraphs: [
          "A ART é exigida em praticamente qualquer atividade técnica de engenharia: projetos, execução de obras, laudos, vistorias, perícias e consultorias. Ou seja, se o serviço envolve responsabilidade técnica, ele precisa de ART. Prefeituras, cartórios, seguradoras e órgãos fiscalizadores costumam exigir o documento para aprovar, registrar ou aceitar o trabalho.",
        ],
      },
      {
        heading: "Por que contratar sem ART é um problema",
        paragraphs: ["Sem ART, você fica exposto em três frentes:"],
        list: [
          "Legal. O projeto pode ser recusado na aprovação, e o serviço não tem responsável formal caso algo dê errado.",
          "Segurança. A ART pressupõe um profissional habilitado assinando pelo trabalho — sem ela, não há garantia de que quem executou é qualificado.",
          "Financeiro. Refazer um projeto recusado ou resolver um problema sem responsável definido sai muito mais caro do que fazer certo na origem.",
        ],
      },
      {
        heading: "Como saber se a sua entrega tem ART",
        paragraphs: [
          "Simples: peça o número da ART registrada. Uma empresa séria emite a ART em toda entrega e entrega o comprovante junto com o projeto. Se houver hesitação nessa hora, é um sinal de alerta.",
        ],
      },
    ],
    summary:
      "A ART é o que transforma um trabalho técnico em um documento com respaldo legal e responsável definido. Na Engenharia & Co, toda entrega — projeto, laudo ou consultoria — sai com ART registrada. É o mínimo que você deve exigir de qualquer empresa de engenharia.",
  },
  {
    slug: "erros-que-atrasam-aprovacao-projeto-prefeitura",
    title: "5 erros que atrasam a aprovação do seu projeto na prefeitura",
    category: "Projetos",
    excerpt: "Os motivos mais comuns de indeferimento e como evitar cada um deles.",
    readingTime: "5 min",
    date: "2026-02-24",
    image: "blueprintsTable",
    keyword: "aprovação de projeto na prefeitura",
    intro:
      "Um projeto recusado na prefeitura não é só um contratempo burocrático — é tempo de obra parado, cronograma estourado e, muitas vezes, custo adicional para corrigir o que poderia ter sido evitado. Depois de anos protocolando projetos em diferentes órgãos, identificamos os erros que mais aparecem nos pareceres de indeferimento. Veja os cinco mais comuns.",
    sections: [
      {
        heading: "1. Projeto fora do zoneamento ou dos índices urbanísticos",
        paragraphs: [
          "Taxa de ocupação, coeficiente de aproveitamento, recuos e gabarito de altura variam por zona e mudam com frequência nos planos diretores. Um projeto desenhado sem checar a legislação vigente para o lote específico é o erro mais comum — e o mais caro de corrigir depois de pronto.",
        ],
      },
      {
        heading: "2. Documentação incompleta ou desatualizada",
        paragraphs: [
          "Certidão de matrícula vencida, ART não registrada antes do protocolo, falta de anuência de concessionárias — cada órgão tem uma lista própria de exigências. Protocolar sem checklist completo é receita para exigência técnica e reinício de fila de análise.",
        ],
      },
      {
        heading: "3. Falta de compatibilização entre disciplinas",
        paragraphs: [
          "Quando o projeto de incêndio, o hidrossanitário e o estrutural não conversam entre si, o analista encontra inconsistências — e inconsistência gera exigência. Compatibilizar antes de protocolar evita idas e vindas evitáveis.",
        ],
      },
      {
        heading: "4. Memorial descritivo genérico",
        paragraphs: [
          "Memoriais copiados de outros projetos, sem os dados específicos do empreendimento, costumam gerar dúvida no analista e pedidos de esclarecimento — cada um deles é uma nova volta no prazo de análise.",
        ],
      },
      {
        heading: "5. Não acompanhar o processo após o protocolo",
        paragraphs: [
          "Muitos projetos ficam parados esperando uma resposta simples porque ninguém acompanha o andamento no órgão. Um responsável técnico monitorando o processo resolve exigências em dias, não em meses.",
        ],
      },
    ],
    summary:
      "A maioria dos indeferimentos tem causa evitável. Um projeto bem levantado, compatibilizado e acompanhado de perto reduz drasticamente o risco de atraso na aprovação — e é exatamente esse suporte que entregamos em todo projeto que assinamos.",
  },
  {
    slug: "projeto-compatibilizado-economia-na-obra",
    title: "Projeto compatibilizado: por que ele economiza dinheiro na obra",
    category: "Projetos",
    excerpt: "Como a incompatibilidade entre disciplinas vira custo no canteiro.",
    readingTime: "4 min",
    date: "2026-03-10",
    image: "concreteStructure",
    keyword: "compatibilização de projetos",
    intro:
      "Uma viga no lugar exato onde deveria passar uma tubulação. Um duto de ar condicionado que não cabe no espaço reservado para ele no forro. Esses conflitos, quando descobertos no papel, custam uma reunião. Quando descobertos na obra, custam demolição, retrabalho e semanas de atraso.",
    sections: [
      {
        heading: "O que é compatibilização de projetos",
        paragraphs: [
          "Compatibilizar é sobrepor os projetos de todas as disciplinas — estrutural, elétrico, hidrossanitário, climatização, incêndio — e verificar, ainda no papel, se eles ocupam o mesmo espaço sem conflito. É um processo técnico, não uma checagem visual superficial.",
        ],
      },
      {
        heading: "Onde a incompatibilidade aparece na obra",
        paragraphs: [
          "Na prática, ela aparece como: furos estruturais não previstos para passagem de tubulação, interferência entre dutos e vigas, pontos de luz e tomadas em paredes que mudaram de posição, shafts insuficientes para a quantidade real de instalações. Cada um desses pontos, resolvido no canteiro, exige decisão improvisada — geralmente mais cara e menos segura que a solução projetada.",
        ],
      },
      {
        heading: "O custo real do retrabalho",
        paragraphs: [
          "Retrabalho na obra não é só material e mão de obra extra. É also parada de outras frentes de serviço, desgaste com o empreiteiro e, frequentemente, alteração estrutural não planejada — que exige nova análise técnica e, em alguns casos, nova aprovação.",
        ],
      },
      {
        heading: "Como a compatibilização entra no nosso processo",
        paragraphs: [
          "Antes de liberar qualquer projeto para execução, sobrepomos todas as disciplinas e resolvemos os conflitos identificados diretamente no projeto. É trabalho de escritório, mais barato e mais rápido que qualquer correção em campo.",
        ],
      },
    ],
    summary:
      "Compatibilizar não é uma etapa opcional para projetos “mais sofisticados” — é o que garante que o projeto que você aprovou é o mesmo que sai construído, sem custo extra por decisões de última hora no canteiro.",
  },
  {
    slug: "laudo-parecer-vistoria-qual-voce-precisa",
    title: "Laudo técnico x parecer x vistoria: qual você precisa?",
    category: "Laudos e Perícia",
    excerpt: "Diferença prática entre os documentos e quando cada um vale.",
    readingTime: "4 min",
    date: "2026-03-24",
    image: "engineerOnSite",
    keyword: "laudo técnico de engenharia",
    intro:
      "É comum pedirem \"um laudo\" quando, na verdade, o que resolveria o problema é uma vistoria simples — ou o contrário: uma vistoria rápida quando a situação exigia um laudo completo com validade pericial. Entender a diferença evita gasto desnecessário e, principalmente, evita usar o documento errado numa situação que exige respaldo técnico maior.",
    sections: [
      {
        heading: "Vistoria técnica",
        paragraphs: [
          "É a inspeção presencial de uma edificação ou estrutura, com registro do que foi observado — geralmente fotográfico. Serve para levantamento de situação atual, entrada e saída de locação de imóvel, ou como base para decisões que não exigem aprofundamento técnico extenso.",
        ],
      },
      {
        heading: "Parecer técnico",
        paragraphs: [
          "Vai além da vistoria: analisa uma questão específica — uma patologia construtiva, uma dúvida sobre viabilidade — e apresenta uma conclusão técnica fundamentada. É mais direcionado do que um laudo completo, mas já carrega peso técnico e assinatura de responsável habilitado.",
        ],
      },
      {
        heading: "Laudo técnico",
        paragraphs: [
          "É o documento mais completo: reúne vistoria, análise técnica aprofundada, memorial de cálculo quando aplicável, e conclusão fundamentada em normas específicas. É o que se usa para regularização, perícia judicial, seguros e devidas diligências de aquisição de imóveis — situações em que o documento pode ser questionado e precisa resistir a esse questionamento.",
        ],
      },
      {
        heading: "Como decidir qual você precisa",
        paragraphs: [
          "A pergunta certa não é \"qual documento é mais barato\", e sim \"para que esse documento vai ser usado\". Se ele vai instruir um processo judicial, negociar com uma seguradora ou embasar uma decisão de investimento, o laudo completo é o caminho — e é isso que orientamos já na primeira conversa, antes de fechar qualquer proposta.",
        ],
      },
    ],
    summary:
      "Vistoria, parecer e laudo não são graus de qualidade do mesmo serviço — são documentos diferentes, para finalidades diferentes. Escolher o certo evita retrabalho e garante que o documento sustente o que você precisa que ele sustente.",
  },
  {
    slug: "quanto-tempo-leva-projeto-executivo",
    title: "Quanto tempo leva um projeto executivo? O que realmente pesa no prazo",
    category: "Obras e Gestão",
    excerpt: "Fatores que definem o cronograma e como acelerar sem perder qualidade.",
    readingTime: "5 min",
    date: "2026-04-07",
    image: "desklaptop",
    keyword: "prazo de projeto executivo",
    intro:
      "\"Quanto tempo demora?\" é a primeira pergunta em praticamente toda reunião de escopo. A resposta honesta é: depende — mas depende de fatores específicos e mensuráveis, não de sorte. Entender o que pesa no prazo ajuda o cliente a planejar melhor e evita expectativa desalinhada com a realidade técnica.",
    sections: [
      {
        heading: "Complexidade e número de disciplinas",
        paragraphs: [
          "Um projeto residencial simples, com poucas disciplinas complementares, corre em semanas. Um projeto industrial com estrutural, elétrico de média tensão, prevenção a incêndio e climatização, compatibilizados entre si, naturalmente exige mais tempo de desenvolvimento e revisão cruzada.",
        ],
      },
      {
        heading: "Qualidade das informações de entrada",
        paragraphs: [
          "Terreno com levantamento topográfico impreciso, programa de necessidades que muda no meio do processo, ou ausência de sondagem geotécnica quando necessária — tudo isso gera retrabalho de projeto, não porque o processo é lento, mas porque a base de informação não estava pronta.",
        ],
      },
      {
        heading: "Ciclos de aprovação com o cliente",
        paragraphs: [
          "Projetos com pontos de validação bem definidos avançam mais rápido do que projetos em que o cliente só vê o resultado no final. Paradoxalmente, revisar junto no meio do caminho encurta o prazo total, porque evita retrabalho de última hora.",
        ],
      },
      {
        heading: "Órgãos externos e prazos de análise",
        paragraphs: [
          "Depois de pronto, o projeto ainda passa por aprovação em órgãos que têm prazo próprio de análise — fora do nosso controle direto, mas que acompanhamos de perto para reduzir o tempo de resposta a exigências.",
        ],
      },
    ],
    summary:
      "Definimos o prazo na proposta técnica com base nesses fatores — não com uma estimativa genérica — e reportamos o andamento durante todo o desenvolvimento, para que você saiba exatamente em que etapa o projeto está.",
  },
  {
    slug: "nr-12-na-pratica",
    title: "NR-12 na prática: o que sua indústria precisa ter em dia",
    category: "Normas e Conformidade",
    excerpt: "Checklist de conformidade para máquinas e equipamentos.",
    readingTime: "5 min",
    date: "2026-04-21",
    image: "industrialPlant",
    keyword: "NR-12 conformidade industrial",
    intro:
      "A NR-12 regula a segurança no trabalho em máquinas e equipamentos — e é uma das normas mais fiscalizadas em ambientes industriais. Não cumprir suas exigências expõe a empresa a autuações, mas o risco maior é o acidente que a norma existe justamente para prevenir.",
    sections: [
      {
        heading: "O que a NR-12 exige, em resumo",
        paragraphs: [
          "A norma estabelece requisitos mínimos de segurança para a fabricação e uso de máquinas e equipamentos, cobrindo desde a fase de projeto até a operação, manutenção e capacitação dos trabalhadores que interagem com eles.",
        ],
      },
      {
        heading: "Checklist básico de conformidade",
        paragraphs: ["Alguns pontos que costumam ser cobrados em fiscalização e auditoria:"],
        list: [
          "Sistemas de segurança (proteções fixas e móveis, dispositivos de intertravamento) instalados e funcionando.",
          "Dispositivos de parada de emergência acessíveis e testados periodicamente.",
          "Inventário de máquinas e equipamentos, com análise de risco de cada um.",
          "Procedimentos de trabalho e segurança documentados e disponíveis aos operadores.",
          "Capacitação formal dos trabalhadores que operam ou fazem manutenção em máquinas.",
          "Manutenção preventiva registrada e dentro do cronograma.",
        ],
      },
      {
        heading: "Onde entra o laudo técnico",
        paragraphs: [
          "A análise de risco e a adequação de máquinas exigem levantamento técnico e, em muitos casos, um laudo de engenheiro habilitado que documente a situação encontrada e o plano de adequação necessário — documento que também serve de base para negociação de prazo com a fiscalização, quando aplicável.",
        ],
      },
      {
        heading: "Adequação não é um projeto único",
        paragraphs: [
          "Conformidade com a NR-12 é um processo contínuo: novas máquinas entram, layouts mudam, e o inventário de risco precisa ser atualizado. Empresas que tratam a norma como checklist pontual normalmente voltam a ficar não conformes em poucos anos.",
        ],
      },
    ],
    summary:
      "Fazemos o diagnóstico de conformidade com a NR-12, o laudo técnico correspondente e o acompanhamento do plano de adequação — para que sua indústria não dependa de uma fiscalização para descobrir uma não conformidade.",
  },
  {
    slug: "como-escolher-empresa-de-engenharia",
    title: "Como escolher uma empresa de engenharia (e fugir das armadilhas)",
    category: "Bastidores",
    excerpt: "Critérios objetivos: CREA, ART, portfólio, contrato.",
    readingTime: "4 min",
    date: "2026-05-05",
    image: "handshake",
    keyword: "como escolher empresa de engenharia",
    intro:
      "O mercado de engenharia tem de tudo: desde escritórios sérios com décadas de responsabilidade técnica até quem desenha projeto sem registro nenhum, por um preço bem mais baixo — até o dia em que esse projeto é recusado ou algo dá errado. Veja o que checar antes de fechar contrato.",
    sections: [
      {
        heading: "Registro ativo no CREA",
        paragraphs: [
          "É o primeiro filtro, e o mais fácil de checar: o registro do profissional ou da empresa no CREA precisa estar ativo. A consulta é pública e leva menos de um minuto no site do conselho regional.",
        ],
      },
      {
        heading: "ART em toda entrega, sem exceção",
        paragraphs: [
          "Peça, por escrito, que a ART seja emitida antes do início do serviço. Empresa séria não hesita nessa conversa — é parte padrão do processo, não um favor.",
        ],
      },
      {
        heading: "Portfólio com projetos verificáveis",
        paragraphs: [
          "Peça exemplos de projetos parecidos com o seu, idealmente com contato de referência. Portfólio genérico ou impossível de verificar é sinal de alerta.",
        ],
      },
      {
        heading: "Contrato com escopo, prazo e valor claros",
        paragraphs: [
          "Desconfie de proposta vaga. Um contrato técnico sério define o que está incluso, o que não está, o prazo de cada etapa e as condições de pagamento — sem letras miúdas para reabrir negociação no meio do serviço.",
        ],
      },
      {
        heading: "Um interlocutor técnico responsável, não só comercial",
        paragraphs: [
          "Se durante a negociação você só fala com o time comercial e nunca com quem vai efetivamente assinar o projeto, vale perguntar diretamente quem é o responsável técnico — e insistir em falar com essa pessoa antes de fechar.",
        ],
      },
    ],
    summary:
      "Esses cinco critérios eliminam a maior parte do risco de contratar mal. Na Engenharia & Co, CREA ativo, ART em toda entrega e contrato com escopo claro não são diferenciais de marketing — são o mínimo que qualquer cliente deveria exigir.",
  },
  {
    slug: "gerenciamento-de-obra-fiscalizacao-tecnica",
    title: "Gerenciamento de obra: o que muda quando tem um engenheiro fiscalizando",
    category: "Obras e Gestão",
    excerpt: "O papel da fiscalização técnica em prazo, custo e segurança.",
    readingTime: "5 min",
    date: "2026-05-19",
    image: "hardHatWorker",
    keyword: "fiscalização técnica de obras",
    intro:
      "Muita gente assume que, uma vez aprovado o projeto e contratada a construtora, o trabalho de engenharia está feito. Na prática, é justamente na execução que desvios de projeto, atrasos e estouros de orçamento costumam acontecer — e é aí que a fiscalização técnica faz diferença.",
    sections: [
      {
        heading: "O que muda no prazo",
        paragraphs: [
          "Com fiscalização técnica ativa, desvios de cronograma são identificados na semana em que acontecem, não no relatório mensal. Isso permite corrigir a rota — realocar equipe, antecipar compra de material — antes que o atraso se acumule.",
        ],
      },
      {
        heading: "O que muda no custo",
        paragraphs: [
          "O engenheiro fiscal acompanha medições, valida quantitativos executados frente ao orçado e identifica aditivos que não correspondem ao que foi de fato entregue. Esse controle, sozinho, costuma pagar o custo do próprio serviço de gerenciamento.",
        ],
      },
      {
        heading: "O que muda na segurança e na qualidade",
        paragraphs: [
          "Fiscalização técnica inclui verificar se a execução está de acordo com o projeto — cobrimento de armadura, especificação de materiais, normas de segurança do trabalho (NR-18). Não é burocracia: é o que garante que a obra pronta é segura e é a que foi projetada.",
        ],
      },
      {
        heading: "O que muda na relação com a construtora",
        paragraphs: [
          "Contraintuitivamente, boas construtoras costumam preferir obras com fiscalização técnica presente: decisões de campo são validadas rapidamente por um interlocutor técnico, sem depender do cliente decidir sozinho ou de trocas de email lentas.",
        ],
      },
    ],
    summary:
      "Gerenciamento de obra não é uma camada extra de burocracia — é o que garante que o projeto aprovado, o orçamento fechado e o cronograma prometido sejam, de fato, o que sai construído.",
  },
];

export function getPostBySlug(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getPostsByCategory(category?: string) {
  if (!category || category === "Todos") return BLOG_POSTS;
  return BLOG_POSTS.filter((post) => post.category === category);
}
