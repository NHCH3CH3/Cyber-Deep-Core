/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURAÇÃO INSTITUCIONAL — edite apenas este arquivo.
 * ─────────────────────────────────────────────────────────────
 *  Campos vazios ("") são ocultados automaticamente no site.
 *  Nenhum dado de contato foi inventado: preencha com os dados reais.
 */

export const siteConfig = {
  name: "CYBER DEEP CORE",
  shortName: "CDC",
  tagline: "Digital Infrastructure. Intelligent Solutions.",
  signature: "Beyond the surface. Into the core.",
  description:
    "A CYBER DEEP CORE projeta, desenvolve e conecta soluções tecnológicas que transformam operações empresariais em estruturas digitais inteligentes, eficientes e escaláveis.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://cyberdeepcore.com.br",
  locale: "pt_BR",
  /** Variações do nome que as pessoas podem digitar na busca. */
  alternateNames: ["Cyber Deep Core", "CyberDeepCore", "Cyberdeepcore"],

  /**
   * Códigos de verificação de ferramentas de busca (opcional).
   * Google Search Console → método "Tag HTML" → copie só o valor de content="...".
   * Se verificar pelo DNS (recomendado), deixe vazio.
   */
  verification: {
    google: "",
    bing: "B03F7D1C75734811363E122438049A93",
  },

  contact: {
    /** E-mail comercial. Ex.: "contato@seudominio.com.br" */
    email: "cyberdeepcore@gmail.com",
    /**
     * WhatsApp no formato internacional, somente dígitos.
     * Ex.: "5511999999999" (55 = Brasil, 11 = DDD).
     */
    whatsapp: "5519995156824",
    /** Mensagem inicial padrão enviada pelo botão de WhatsApp. */
    whatsappMessage:
      "Olá! Vim pelo site da CYBER DEEP CORE e gostaria de conversar sobre um projeto.",
  },

  /** Redes sociais — deixe vazio para não exibir. */
  social: {
    linkedin: "",
    instagram: "",
    github: "",
    x: "",
    youtube: "",
  },

  /** Opções do formulário de contato. */
  form: {
    /**
     * Serviço externo de envio usado na hospedagem estática (GitHub Pages),
     * onde não há servidor. FormSubmit encaminha as mensagens para o e-mail.
     * Na primeira mensagem, o FormSubmit envia um e-mail de ATIVAÇÃO para este
     * endereço — é preciso clicar no link uma única vez.
     */
    externalEndpoint: "https://formsubmit.co/ajax/cyberdeepcore@gmail.com",
    segments: [
      "Indústria",
      "Varejo e e-commerce",
      "Serviços",
      "Saúde",
      "Financeiro",
      "Educação",
      "Logística",
      "Agronegócio",
      "Construção e imobiliário",
      "Tecnologia",
      "Setor público",
      "Outro",
    ],
    solutionTypes: [
      "Digital Architecture",
      "Software Development",
      "Business Intelligence",
      "Financial Intelligence",
      "Digital Infrastructure",
      "Web Experience",
      "Automation & Integration",
      "Brand & Digital Positioning",
      "Ainda não sei — quero orientação",
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Sobre", href: "#sobre" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Abordagem", href: "#abordagem" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
] as const;

export function whatsappUrl(message?: string) {
  const number = siteConfig.contact.whatsapp.replace(/\D/g, "");
  if (!number) return null;
  const text = encodeURIComponent(message ?? siteConfig.contact.whatsappMessage);
  return `https://wa.me/${number}?text=${text}`;
}
