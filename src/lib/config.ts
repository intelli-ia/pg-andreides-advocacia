/**
 * Ponto único para tudo o que depende do cliente.
 * Preencheu aqui, o site inteiro se atualiza.
 */

/** WhatsApp dos botões: DDI + DDD + número, só dígitos. (79) 92140-3616. */
export const WHATSAPP_PHONE: string = "5579921403616";

/** Mensagem que já aparece escrita no chat. */
export const WHATSAPP_MESSAGE = "Olá! Vim do site e gostaria de mais informações";

/**
 * Link usado por todos os botões de contato.
 * Sem número confirmado, os botões levam ao bloco de contato (nunca a um número inventado).
 */
export const WHATSAPP_URL = WHATSAPP_PHONE
  ? `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  : "#contato";

/** Dados do bloco de contato e rodapé. Vazio = o item não aparece. */
export const ADDRESS: string = "";
export const OPENING_HOURS: string = "";
export const MAP_URL: string = "";

/** IDs de rastreamento. Vazio = o script não é carregado. */
export const GTM_ID: string = "";

/** ID de medição do Google Analytics 4 (fluxo "Andreides Advocacia"). */
export const GA_ID: string = "G-61RL9ND5Q0";

export const SITE_URL = "https://andreidesadvocacia.com.br";

/**
 * Fotos em public/fotos/.
 * Sem caminho preenchido, o retrato mostra o brasão no lugar. Usar sempre .webp.
 */
export const PHOTOS = {
  /** retrato ao lado do título (vertical, 4:5) */
  marcosHero: "/fotos/marcos-retrato.webp",
  /** retrato profissional do bloco "Conheça" (vertical, perto de 2:3) */
  marcosAbout: "/fotos/marcos-perfil.webp",

  /* imagens ambiente (banco Unsplash, licença livre) */
  hero: "/fotos/hero.webp",
  contact: "/fotos/contato.webp",
  /** faixa larga entre o atendimento e o "Conheça" */
  columns: "/fotos/colunas.webp",
  /** imagem ilustrativa ao lado dos três passos (trocar por uma foto real do escritório) */
  office: "/fotos/escritorio.webp",
};
