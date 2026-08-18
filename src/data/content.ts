export const EVENT = {
  date: "16 de Setembro de 2026",
  dateShort: "16 de Setembro",
  time: "Das 14h às 19h",
  city: "São Paulo — SP",
  venueName: "Bristol The Time Hotel",
  address: [
    "R. Hans Oersted, 115",
    "Cidade Monções",
    "São Paulo — SP",
    "CEP 04575-010",
  ],
};

export const CHECKOUT_FORMS = {
  promocional: {
    src: "https://api.leadconnectorhq.com/widget/form/c2KJBo2XI2eqOQZr149I",
    id: "inline-c2KJBo2XI2eqOQZr149I",
    formId: "c2KJBo2XI2eqOQZr149I",
    title: "WP27 - São Paulo - Pré Checkout - Lote Promocional",
    height: 400,
  },
  vip: {
    src: "https://api.leadconnectorhq.com/widget/form/uaqW1iNrhXf9iXIxkQBD",
    id: "inline-uaqW1iNrhXf9iXIxkQBD",
    formId: "uaqW1iNrhXf9iXIxkQBD",
    title: "WP27 - São Paulo - Pré Checkout - VIP",
    height: 400,
  },
} as const;

export type CheckoutTier = keyof typeof CHECKOUT_FORMS;

// Webhook do GHL que dispara a automação de criar oportunidade + aplicar tag
// (o form embedado sozinho não aciona essa automação, precisa desse POST
// separado — ver memória "feedback-workshop-checkout-webhook-process").
export const CHECKOUT_WEBHOOK_URL =
  "https://services.leadconnectorhq.com/hooks/gUcFh6gZk0tVEUqHHCcl/webhook-trigger/jAdxBedgoK20wLOUX2SZ";

export const WHATSAPP_URL =
  "https://api.whatsapp.com/send/?phone=556196615454&text=Preciso%20de%20ajuda%20sobre%20o%20WORKSHOP%20PRESENCIAL%20AG%C3%8ANCIA%20ENXUTA";

export const INSTAGRAM = {
  rodrigo: "https://www.instagram.com/rodrigobindes",
  gui: "https://www.instagram.com/guicardosogc",
};

export const YOUTUBE_VIDEO_ID = "MC0RRH4NJgE";

export const DEPOIMENTOS = Array.from({ length: 16 }, (_, i) => `/assets/depoimento-${i + 1}.webp`);
