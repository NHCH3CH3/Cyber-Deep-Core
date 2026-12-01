/**
 * Conteúdo textual do site. Edite livremente — os componentes
 * apenas leem estas estruturas.
 */

export type SolutionIconKey =
  | "architecture"
  | "software"
  | "bi"
  | "finance"
  | "infra"
  | "web"
  | "automation"
  | "brand";

export const solutions: {
  id: string;
  code: string;
  title: string;
  lead: string;
  body: string;
  icon: SolutionIconKey;
}[] = [
  {
    id: "digital-architecture",
    code: "01",
    title: "Digital Architecture",
    lead: "Estruturação de ecossistemas digitais empresariais.",
    body: "Desenvolvimento de ambientes tecnológicos integrados, organizados e projetados para atender às necessidades específicas de cada operação.",
    icon: "architecture",
  },
  {
    id: "software-development",
    code: "02",
    title: "Software Development",
    lead: "Desenvolvimento de sistemas e aplicações personalizadas.",
    body: "Transformamos processos complexos em ferramentas digitais intuitivas, eficientes e funcionais.",
    icon: "software",
  },
  {
    id: "business-intelligence",
    code: "03",
    title: "Business Intelligence",
    lead: "Dashboards, painéis gerenciais e inteligência operacional.",
    body: "Transformamos dados em informações visuais estratégicas, permitindo maior clareza, acompanhamento e controle das operações.",
    icon: "bi",
  },
  {
    id: "financial-intelligence",
    code: "04",
    title: "Financial Intelligence",
    lead: "Estruturas de gestão e análise financeira.",
    body: "Desenvolvimento de painéis financeiros, indicadores, acompanhamento de resultados e organização de informações para tomada de decisões.",
    icon: "finance",
  },
  {
    id: "digital-infrastructure",
    code: "05",
    title: "Digital Infrastructure",
    lead: "Servidores, ambientes digitais e arquitetura tecnológica.",
    body: "Configuração, organização e estruturação de ambientes tecnológicos para suportar sistemas, aplicações e operações empresariais.",
    icon: "infra",
  },
  {
    id: "web-experience",
    code: "06",
    title: "Web Experience",
    lead: "Websites institucionais, plataformas digitais e presença online.",
    body: "Desenvolvimento de experiências digitais que unem posicionamento estratégico, design sofisticado, performance e funcionalidade.",
    icon: "web",
  },
  {
    id: "automation-integration",
    code: "07",
    title: "Automation & Integration",
    lead: "Integração entre sistemas, processos e plataformas.",
    body: "Reduzimos fragmentação operacional por meio de soluções que conectam diferentes ferramentas, dados e fluxos de trabalho.",
    icon: "automation",
  },
  {
    id: "brand-digital-positioning",
    code: "08",
    title: "Brand & Digital Positioning",
    lead: "Estratégia de posicionamento e identidade digital.",
    body: "Construção e estruturação de marcas no ambiente digital, incluindo identidade, comunicação, posicionamento e presença estratégica.",
    icon: "brand",
  },
];

export const approach = [
  {
    code: "01",
    title: "Discovery",
    body: "Compreensão profunda do negócio, desafios, necessidades e objetivos.",
    tags: ["Imersão", "Diagnóstico", "Objetivos"],
  },
  {
    code: "02",
    title: "Architecture",
    body: "Planejamento da estrutura, tecnologia, integrações e experiência da solução.",
    tags: ["Estrutura", "Stack", "Integrações", "UX"],
  },
  {
    code: "03",
    title: "Development",
    body: "Construção, implementação, integração e validação.",
    tags: ["Build", "Deploy", "Testes"],
  },
  {
    code: "04",
    title: "Evolution",
    body: "Acompanhamento, otimização, manutenção e evolução contínua de acordo com as necessidades do negócio.",
    tags: ["Monitoramento", "Otimização", "Roadmap"],
  },
];

export const ecosystemNodes = [
  { id: "apps", label: "Aplicações", desc: "Interfaces web e mobile que colocam processos nas mãos de quem opera." },
  { id: "systems", label: "Sistemas", desc: "Núcleos de regra de negócio, cadastros e fluxos centrais da operação." },
  { id: "data", label: "Dados", desc: "Camada única e organizada de informação, origem confiável para decisões." },
  { id: "dashboards", label: "Dashboards", desc: "Leitura visual e estratégica do que acontece, em tempo adequado." },
  { id: "ops", label: "Gestão operacional", desc: "Acompanhamento de rotinas, tarefas, SLAs e responsabilidades." },
  { id: "finance", label: "Inteligência financeira", desc: "Indicadores, fluxo de caixa, resultados e visão de margem." },
  { id: "infra", label: "Infraestrutura", desc: "Servidores, nuvem e ambientes que sustentam tudo com estabilidade." },
  { id: "integrations", label: "Integrações", desc: "APIs e conectores que fazem ferramentas diferentes conversarem." },
  { id: "web", label: "Websites", desc: "Presença digital conectada à operação, não isolada dela." },
  { id: "automation", label: "Automação", desc: "Tarefas repetitivas executadas por regras, com rastreabilidade." },
] as const;

export type EcosystemNodeId = (typeof ecosystemNodes)[number]["id"];

/** Conexões entre nós (além de todos se ligarem ao núcleo). */
export const ecosystemLinks: [EcosystemNodeId, EcosystemNodeId][] = [
  ["apps", "systems"],
  ["systems", "data"],
  ["data", "dashboards"],
  ["dashboards", "finance"],
  ["finance", "ops"],
  ["ops", "automation"],
  ["automation", "integrations"],
  ["integrations", "systems"],
  ["infra", "systems"],
  ["infra", "web"],
  ["web", "apps"],
  ["integrations", "web"],
  ["data", "finance"],
];

export type ProjectMockup = "bi" | "finance" | "ops" | "web";

export const projects: {
  id: string;
  label: string;
  name: string;
  segment: string;
  challenge: string;
  solution: string;
  architecture: string[];
  results: string;
  mockup: ProjectMockup;
}[] = [
  {
    id: "core-insight",
    label: "CONCEPT PROJECT",
    name: "Core Insight — Painel de Inteligência Operacional",
    segment: "Operações multiunidade · conceitual",
    challenge:
      "Empresas com várias unidades costumam operar com planilhas dispersas, relatórios manuais e pouca visibilidade consolidada do que acontece em cada ponto.",
    solution:
      "Arquitetura de dados centralizada com ingestão de múltiplas fontes, camada de indicadores padronizados e dashboards por nível de decisão — diretoria, gestão e operação.",
    architecture: ["ETL / ingestão de dados", "Data warehouse", "API de indicadores", "Dashboards web", "Controle de acesso por perfil"],
    results:
      "Demonstração conceitual. Não representa cliente real; números exibidos são ilustrativos.",
    mockup: "bi",
  },
  {
    id: "ledger-vision",
    label: "DEMONSTRAÇÃO DE CAPACIDADE",
    name: "Ledger Vision — Estrutura de Inteligência Financeira",
    segment: "Gestão financeira empresarial · conceitual",
    challenge:
      "Informações financeiras espalhadas entre ERP, bancos e planilhas dificultam a leitura de fluxo de caixa, margem e resultado com agilidade.",
    solution:
      "Painel financeiro com conciliação estruturada, DRE gerencial, projeção de caixa e indicadores por centro de custo, conectado às fontes existentes.",
    architecture: ["Integração ERP / bancos", "Modelo de dados financeiro", "DRE gerencial", "Projeções", "Alertas"],
    results:
      "Demonstração de capacidade. Sem cliente associado; valores e gráficos são fictícios.",
    mockup: "finance",
  },
  {
    id: "flowgrid",
    label: "ARQUITETURA DEMONSTRATIVA",
    name: "FlowGrid — Sistema de Gestão Operacional",
    segment: "Serviços e operações de campo · conceitual",
    challenge:
      "Processos operacionais dependentes de mensagens, papéis e controles paralelos geram retrabalho, perda de histórico e baixa rastreabilidade.",
    solution:
      "Aplicação web/mobile com fluxos configuráveis, ordens de trabalho, status em tempo real, automações de notificação e integração com sistemas existentes.",
    architecture: ["Aplicação web + PWA", "Motor de fluxos", "Automação de eventos", "Integrações via API", "Infraestrutura em nuvem"],
    results:
      "Arquitetura demonstrativa. Não descreve projeto entregue a cliente.",
    mockup: "ops",
  },
  {
    id: "presence-engine",
    label: "CONCEPT PROJECT",
    name: "Presence Engine — Plataforma Institucional Integrada",
    segment: "Presença digital corporativa · conceitual",
    challenge:
      "Sites institucionais isolados da operação não capturam demanda de forma estruturada nem refletem o posicionamento real da empresa.",
    solution:
      "Website de alta performance com posicionamento estratégico, captação qualificada integrada a CRM e automações, SEO técnico e gestão de conteúdo.",
    architecture: ["Next.js / React", "CMS headless", "Integração CRM", "SEO técnico", "Analytics"],
    results:
      "Concept project. Exemplo de arquitetura, sem métricas de cliente.",
    mockup: "web",
  },
];

export const differentials = [
  { title: "Soluções personalizadas", body: "Nada de pacote fechado. Cada estrutura nasce do seu contexto." },
  { title: "Visão integrada", body: "Sistemas, dados e pessoas pensados como um único organismo." },
  { title: "Arquitetura orientada ao negócio", body: "A tecnologia segue a estratégia — nunca o contrário." },
  { title: "Design e tecnologia juntos", body: "Engenharia sólida com experiência clara e sofisticada." },
  { title: "Necessidade real", body: "Desenvolvimento orientado ao problema, não à tendência." },
  { title: "Flexibilidade tecnológica", body: "A stack certa para cada desafio, sem dependência de fornecedor." },
  { title: "Integração de sistemas", body: "Conectamos o que já existe ao que precisa existir." },
  { title: "Visão de longo prazo", body: "Estruturas preparadas para evoluir junto com a operação." },
  { title: "Eficiência e clareza", body: "Menos fricção operacional. Mais leitura do que importa." },
];

export const manifesto = [
  "Não acreditamos em tecnologia construída apenas para acompanhar o presente.",
  "Acreditamos em estruturas capazes de antecipar necessidades, conectar possibilidades e transformar a maneira como empresas operam.",
];

export const manifestoBeats = ["O futuro não acontece por acaso.", "Ele é projetado.", "Ele é desenvolvido.", "Ele é construído."];
