/**
 * Copy do site, transcrita do documento do cliente. Alterar somente com aprovação.
 * As notas internas ([Visual], [CONFIRMAR], [PEDIR]) não aparecem na página.
 */

import { WHATSAPP_URL } from "@/lib/config";

export const BRAND = "Andreides Advocacia";
export const IDENTIFICATION = ["Marcos Andreides", "Advogado", "OAB/BA 80.252"];

/** Rótulos curtos do menu (derivados dos títulos das seções). "Contato" abre direto o WhatsApp. */
export const NAV = [
  { href: "#areas", label: "Áreas de atuação" },
  { href: "#atendimento", label: "Atendimento" },
  { href: "#sobre", label: "Sobre o Marcos" },
  { href: WHATSAPP_URL, label: "Contato" },
];

export const HERO = {
  title: ["Andreides", "Advocacia"],
  practiceTitle: "Direito Agrário e Tributário",
  subtitle: "Assessoria jurídica para pessoas, empresas e produtores rurais.",
  primary: "Falar com o escritório",
  secondary: "Conhecer as áreas de atuação",
};

export const AREAS = {
  title: "Áreas de atuação",
  featuredTitle: "Direito Agrário e Crédito Rural",
  featured: [
    {
      title: "Crédito e endividamento rural",
      text: "Análise de contratos de financiamento rural para produtores com parcelas a vencer, dificuldades de pagamento após perdas na safra ou cobranças em andamento.",
      photo: "/fotos/area-credito.webp",
    },
    {
      title: "Seguro rural",
      text: "Orientação sobre cobertura, pedidos de indenização e respostas da seguradora após perdas na produção. A análise considera a apólice, os registros da perda e as comunicações sobre o pedido.",
      photo: "/fotos/area-seguro.webp",
    },
    {
      title: "Regularização de imóveis rurais",
      text: "Análise dos documentos da propriedade para identificar pendências de registro ou transferência e avaliar os caminhos de regularização.",
      photo: "/fotos/area-imovel.webp",
    },
    {
      title: "Tributário para médicos e clínicas",
      text: "Análise da tributação da atividade médica a partir dos serviços prestados e dos documentos da operação, inclusive em questões de equiparação hospitalar.",
      photo: "/fotos/area-tributario.webp",
    },
  ],
  otherTitle: "Outras áreas de atuação",
  other: [
    { title: "Direito Civil", text: "Contratos, cobranças e responsabilidade civil.", photo: "/fotos/outra-civil.webp" },
    { title: "Direito de Família e Sucessões", text: "Divórcio, guarda, pensão alimentícia, inventário e partilha de bens.", photo: "/fotos/outra-familia.webp" },
    { title: "Direito do Consumidor", text: "Questões com produtos, serviços, cobranças e contratos de consumo.", photo: "/fotos/outra-consumidor.webp" },
    { title: "Direito Trabalhista", text: "Contratos de trabalho, verbas rescisórias e conflitos trabalhistas.", photo: "/fotos/outra-trabalho.webp" },
    { title: "Direito Previdenciário", text: "Aposentadorias, pensões e outros benefícios previdenciários.", photo: "/fotos/outra-previdencia.webp" },
    { title: "Direito Empresarial", text: "Contratos comerciais e questões entre sócios.", photo: "/fotos/outra-empresa.webp" },
  ],
  cta: "Falar com o escritório",
};

export const PROCESS = {
  title: "Como funciona o atendimento",
  steps: [
    {
      title: "Você fala com o escritório",
      text: "Pelo WhatsApp, conte brevemente o que aconteceu ou qual decisão precisa tomar. O escritório orienta você sobre como marcar o atendimento e quais documentos separar.",
    },
    {
      title: "O advogado analisa a sua situação",
      text: "No atendimento, Marcos Andreides ouve o seu relato, examina os documentos disponíveis e explica quais pontos precisam ser esclarecidos.",
    },
    {
      title: "Vocês conversam sobre o próximo passo",
      text: "Se for preciso complementar a documentação ou avaliar alguma medida, o Marcos explica o que isso envolve e quais opções podem ser discutidas para o seu caso.",
    },
  ],
  cta: "Falar pelo WhatsApp",
};

export const ABOUT = {
  title: "Conheça Marcos\u00a0Andreides",
  role: "Advogado · OAB/BA 80.252",
  text: [
    "Sou Marcos Andreides, advogado da Andreides Advocacia. Atendo pessoas, empresas e produtores rurais em diferentes áreas do Direito.",
    "Uma das frentes do meu trabalho é a orientação ao produtor rural. Quando a safra rende menos do que o previsto, por exemplo, uma parcela do financiamento pode virar uma preocupação para toda a operação. Meu papel é entender o que aconteceu, analisar os documentos e explicar as alternativas que podem ser avaliadas naquela situação.",
    "Essa forma de trabalhar também orienta os demais atendimentos do escritório: entender o que a pessoa precisa decidir e explicar o que deve ser considerado antes do próximo passo.",
  ],
  cta: "Falar com o escritório",
};

export const CONTACT = {
  title: "Fale com a Andreides Advocacia",
  text: "Para iniciar o atendimento, envie uma mensagem pelo WhatsApp com seu nome e o assunto sobre o qual quer conversar. O escritório orienta você sobre o próximo passo e, se for preciso, indica quais informações reunir.",
  cta: "Falar pelo WhatsApp",
};

export const SEO = {
  title: "Andreides Advocacia | Assessoria Jurídica",
  /** A frase sobre WhatsApp só entra depois que o canal oficial for confirmado. */
  description:
    "Conheça a Andreides Advocacia, escritório de Marcos Andreides. Assessoria jurídica para pessoas, empresas e produtores rurais.",
  descriptionWhatsapp: " Atendimento via WhatsApp.",
  keywords: ["Andreides Advocacia", "Marcos Andreides", "assessoria jurídica", "advocacia para produtores rurais"],
};
