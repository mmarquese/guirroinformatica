// Todo o texto do site mora aqui. Para trocar uma oferta, um texto ou incluir
// preços, edite este arquivo; os componentes só leem daqui.
// Fonte: bio e legendas do Instagram @guirroinformatica (dez/2026).

export type Product = {
  id: string;
  kicker: string;
  title: string;
  description: string;
  bullets: string[];
  image?: string;
  alt?: string;
  icon: "gamepad" | "monitor" | "laptop" | "cpu";
  message: string;
  layout: "feature" | "tall" | "normal";
};

export type Offer = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageSm: string;
  video?: string;
  poster?: string;
  alt: string;
  message: string;
};

export type Step = { id: string; label: string; title: string; description: string };

export type Stat = {
  id: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
};

export type Faq = { q: string; a: string };

export const site = {
  name: "Guirro Informática",
  // Defina NEXT_PUBLIC_SITE_URL com o domínio final antes de publicar.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  instagram: "https://www.instagram.com/guirroinformatica/",
  instagramHandle: "@guirroinformatica",
  region: "Grande São Paulo",
};

export const media = {
  hero: "/media/hero-pc.webp",
  delivery: "/media/entrega-mesmo-dia.webp",
  feature: "/media/destaque.mp4",
  featurePoster: "/media/destaque-poster.webp",
};

export const nav = [
  { href: "#produtos", label: "Produtos" },
  { href: "#ofertas", label: "Ofertas" },
  { href: "#manutencao", label: "Manutenção" },
  { href: "#duvidas", label: "Dúvidas" },
];

export const hero = {
  eyebrow: "Venda · Manutenção · Upgrades",
  titleTop: "Computadores prontos para usar.",
  titleBottom: "Entregues hoje.",
  description:
    "PCs completos, PCs gamer e notebooks com Windows 11, Office e seus jogos favoritos já instalados. É ligar e começar a usar.",
  badges: ["Garantia de 1 ano", "Até 10x sem juros", "Entrega no mesmo dia na Grande SP"],
  message: "Olá! Vim pelo site e quero escolher um computador.",
};

export const brands = ["Intel", "AMD", "NVIDIA GeForce", "Windows 11", "Office", "CorelDRAW", "Dell", "HP"];
export const games = ["Fortnite", "GTA V", "Roblox", "Minecraft", "CrossFire", "Emuladores"];

export const products: Product[] = [
  {
    id: "pc-gamer",
    kicker: "Para jogar sem limites",
    title: "PC Gamer",
    description: "Gabinete com vidro e LED RGB, novo e lacrado, com teclado e mouse gamer.",
    bullets: ["Intel Core i5", "16 a 20 GB de RAM", "SSD de 1 TB", "Placa de vídeo NVIDIA"],
    image: "/media/destaque-poster.webp",
    alt: "PC gamer ligado rodando um jogo, com teclado gamer iluminado em RGB sobre a bancada da loja",
    icon: "gamepad",
    message: "Olá! Vim pelo site e quero saber mais sobre o PC Gamer.",
    layout: "feature",
  },
  {
    id: "pc-completo",
    kicker: "Estudo e trabalho",
    title: "PC Completo",
    description: "Dell e HP com monitor, teclado e mouse. Pronto para usar no mesmo dia.",
    bullets: ["Intel Core i5 ou AMD", "Windows 11 + Office", "Saída para 2 monitores", "Caixa de som embutida"],
    image: "/media/ofertas/natal-completo-poster.webp",
    alt: "Computador completo HP com monitor, teclado e mouse em funcionamento na bancada da loja",
    icon: "monitor",
    message: "Olá! Vim pelo site e quero saber mais sobre o Computador Completo.",
    layout: "tall",
  },
  {
    id: "notebooks",
    kicker: "Leve para qualquer lugar",
    title: "Notebooks",
    description: "Notebooks para estudo, trabalho e home office. Consulte os modelos disponíveis.",
    bullets: ["Garantia de 1 ano", "Atendimento pelo WhatsApp"],
    icon: "laptop",
    message: "Olá! Vim pelo site e quero ver os notebooks disponíveis.",
    layout: "normal",
  },
  {
    id: "upgrades",
    kicker: "Mais desempenho",
    title: "Peças e Upgrades",
    description: "Memória, SSD e placa de vídeo para deixar seu computador mais rápido.",
    bullets: ["Memória e SSD", "Placa de vídeo"],
    icon: "cpu",
    message: "Olá! Vim pelo site e quero fazer um upgrade no meu computador.",
    layout: "normal",
  },
];

const offer = (
  id: string,
  title: string,
  subtitle: string,
  alt: string,
  opts: { video?: boolean } = { video: true },
): Offer => ({
  id,
  title,
  subtitle,
  image: `/media/ofertas/${id}-1080.webp`,
  imageSm: `/media/ofertas/${id}-640.webp`,
  ...(opts.video
    ? { video: `/media/ofertas/${id}.mp4`, poster: `/media/ofertas/${id}-poster.webp` }
    : {}),
  alt,
  message: `Olá! Vim pelo site e tenho interesse na oferta: ${title}.`,
});

export const offers: Offer[] = [
  offer(
    "gamer-rgb-branco",
    "PC Gamer RGB Branco",
    "Core i5 · 20 GB · SSD 1 TB · NVIDIA",
    "Flyer do PC gamer branco com vidro RGB, Intel Core i5, 20 GB de RAM, SSD de 1 TB e placa NVIDIA",
  ),
  offer(
    "gamer-i5-16gb",
    "PC Gamer Core i5",
    "16 GB · SSD 1 TB · teclado e mouse gamer",
    "Flyer do PC gamer com Intel Core i5, 16 GB de RAM, SSD de 1 TB e garantia de 1 ano",
  ),
  offer(
    "natal-gamer-v2",
    "Natal Gamer",
    "Core i5 · 16 GB · GeForce GTX · jogos inclusos",
    "Flyer de Natal do PC gamer com Core i5, 16 GB de RAM, SSD de 1 TB e placa GeForce GTX",
  ),
  offer(
    "dell-i5",
    "Dell Core i5 Completo",
    "Monitor 19\" · Windows 11 · Office e CorelDRAW",
    "Flyer do computador Dell Core i5 completo com monitor de 19 polegadas, teclado e mouse",
  ),
  offer(
    "hp-a10",
    "HP AMD A10 Completo",
    "8 GB · Radeon · Windows 11 e Office",
    "Flyer do computador completo HP com AMD A10, 8 GB de RAM, placa Radeon e Windows 11",
  ),
  offer(
    "natal-completo",
    "Completo para presentear",
    "Monitor LED · teclado e mouse · pronta entrega",
    "Computador completo HP ligado com Windows 11, monitor, teclado e mouse sobre a bancada da loja",
  ),
  offer(
    "completo-i5",
    "Completo Core i5",
    "Pronto para estudo, trabalho e jogos leves",
    "Computador completo Core i5 rodando um jogo, com monitor, teclado e mouse",
  ),
];

export const maintenanceServices = [
  "Formatação",
  "Otimização avançada",
  "Instalação de sistema",
  "Instalação de programas",
  "Upgrade de memória e SSD",
  "Troca de placa de vídeo",
  "Limpeza interna",
];

export const steps: Step[] = [
  {
    id: "diagnostico",
    label: "Etapa 01",
    title: "Diagnóstico",
    description: "Você conta o que está acontecendo e a gente identifica a causa do problema.",
  },
  {
    id: "orcamento",
    label: "Etapa 02",
    title: "Orçamento",
    description: "Você recebe o orçamento pelo WhatsApp e decide se quer seguir.",
  },
  {
    id: "reparo",
    label: "Etapa 03",
    title: "Reparo ou upgrade",
    description: "Formatação, otimização, troca de peças ou upgrade, conforme o combinado.",
  },
  {
    id: "testes",
    label: "Etapa 04",
    title: "Testes",
    description: "O computador passa por testes de desempenho em trabalho e jogos.",
  },
  {
    id: "entrega",
    label: "Etapa 05",
    title: "Entrega",
    description: "Seu computador volta pronto para usar, mais rápido e estável.",
  },
];

export const stats: Stat[] = [
  { id: "garantia", value: 1, suffix: " ano", label: "de garantia", detail: "em todos os computadores" },
  { id: "parcelas", value: 10, suffix: "x", label: "sem juros", detail: "no cartão de crédito" },
  { id: "shopee", value: 4.6, decimals: 1, suffix: "★", label: "na Shopee", detail: "cerca de 1,9 mil avaliações" },
  { id: "estados", value: 27, label: "estados", detail: "enviamos para todo o Brasil" },
];

export const delivery = {
  eyebrow: "Entrega expressa",
  title: "Comprou hoje? Recebe hoje.",
  description:
    "Entrega via motoboy no mesmo dia para toda a Grande São Paulo. Para outros estados, enviamos para todo o Brasil.",
  bullets: ["Notebooks", "Computadores", "Peças"],
  message: "Olá! Vim pelo site e quero receber meu computador hoje.",
  alt: "Entregador da Guirro Informática com mochila e capacete da marca, ao lado do texto 'você recebe seu computador no mesmo dia'",
};

export const faqs: Faq[] = [
  {
    q: "Os computadores têm garantia?",
    a: "Sim. Todos os computadores têm 1 ano de garantia.",
  },
  {
    q: "Quais são as formas de pagamento?",
    a: "Aceitamos cartões de crédito e parcelamos em até 10x sem juros. Para outras formas de pagamento, fale com a gente no WhatsApp.",
  },
  {
    q: "Em quanto tempo recebo meu computador?",
    a: "Na Grande São Paulo, entregamos no mesmo dia via motoboy. Para outros estados, enviamos para todo o Brasil; consulte prazo e frete no WhatsApp.",
  },
  {
    q: "O computador já vem pronto para usar?",
    a: "Sim. Os computadores vêm com Windows 11, Office e CorelDRAW instalados, além de jogos como Roblox e Minecraft. Os modelos completos acompanham monitor, teclado e mouse.",
  },
  {
    q: "O PC Gamer roda Fortnite e GTA V?",
    a: "Sim. Os PCs gamer com Intel Core i5, 16 GB de RAM ou mais, SSD de 1 TB e placa de vídeo NVIDIA rodam Fortnite, GTA V, Roblox, Minecraft e emuladores.",
  },
  {
    q: "Vocês fazem manutenção e upgrade no meu computador?",
    a: "Sim. Fazemos formatação, otimização, instalação de sistema e programas e upgrades de memória, SSD e placa de vídeo. Chame no WhatsApp para um orçamento.",
  },
];

export const finalCta = {
  title: "Seu próximo computador está a uma mensagem de distância.",
  description: "Fale com a Guirro no WhatsApp, escolha a configuração ideal e receba hoje mesmo na Grande São Paulo.",
  message: "Olá! Vim pelo site e quero escolher meu computador.",
};
