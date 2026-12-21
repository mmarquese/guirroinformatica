// Todo o texto do site mora aqui. Para trocar uma oferta, um texto ou incluir
// preços, edite este arquivo; os componentes só leem daqui.
// Fontes: bio e legendas do Instagram @guirroinformatica e material enviado pela Guirro em 16/12/2026.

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
  tag: string;
  title: string;
  photo: string;
  photoSm: string;
  alt: string;
  specs: string[];
  includes: string[];
  software?: string[];
  games: string[];
  payment: string;
  video?: string;
  poster?: string;
  message: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageSm: string;
  alt: string;
  video?: string;
  poster?: string;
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
  // Domínio final em NEXT_PUBLIC_SITE_URL. Sem ele, usa o endereço da Vercel (versão de revisão).
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  /** Só libera o Google depois que o domínio final for definido. */
  indexable: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
  instagram: "https://www.instagram.com/guirroinformatica/",
  instagramHandle: "@guirroinformatica",
  region: "Grande São Paulo",
};

export const media = {
  hero: "/media/hero-pc.webp",
  heroCutout: "/media/hero-pc-cutout.webp",
  delivery: "/media/entrega-mesmo-dia.webp",
  feature: "/media/destaque.mp4",
  featurePoster: "/media/destaque-poster.webp",
};

export const nav = [
  { href: "/#produtos", label: "Produtos" },
  { href: "/#corporativas", label: "Corporativas" },
  { href: "/delivery", label: "Delivery" },
  { href: "/#ofertas", label: "Ofertas" },
  { href: "/#manutencao", label: "Manutenção" },
  { href: "/#loja", label: "Loja" },
];

export const hero = {
  eyebrow: "Venda · Manutenção · Upgrades",
  titlePrefix: "Seu",
  titleWords: ["PC Gamer", "PC completo", "notebook"],
  titleMiddle: "pronto para usar,",
  titleEnd: "entregue",
  titleHighlight: "hoje.",
  description:
    "PCs completos, PCs gamer e notebooks HP, Dell e Lenovo, com Windows 11, Office e seus programas já instalados. É ligar e começar a usar.",
  badges: ["Garantia de 1 ano", "Até 10x sem juros", "Entrega no mesmo dia na Grande SP"],
  message: "Olá! Vim pelo site e quero escolher um computador.",
};

export const brands = ["Intel", "AMD", "NVIDIA GeForce", "Radeon", "Windows 11", "Office", "CorelDRAW", "Photoshop", "HP", "Dell", "Lenovo"];
export const games = ["Fortnite", "GTA V", "Roblox", "Minecraft", "CrossFire", "Emuladores"];

// Fonte: perfil comercial da Guirro no WhatsApp (18/12/2026).
export type Segment = {
  id: string;
  icon: "building" | "home" | "gamepad" | "palette";
  title: string;
  description: string;
  tags: string[];
  message: string;
};

export const segments = {
  eyebrow: "Empresa de TI especializada",
  title: "A máquina certa para cada uso.",
  description: "Montamos a máquina conforme o seu uso, em casa, no escritório ou na produção.",
  topBrands: ["HP", "Dell", "Lenovo"],
  items: [
    {
      id: "empresas",
      icon: "building",
      title: "Empresas e call center",
      description: "Máquinas corporativas padronizadas para escritórios, equipes e operações de call center.",
      tags: ["Corporativo", "Várias unidades", "Office"],
      message: "Olá! Vim pelo site e quero um orçamento de máquinas para a minha empresa.",
    },
    {
      id: "home-office",
      icon: "home",
      title: "Home office",
      description: "Computador ou notebook pronto para trabalhar de casa, com Windows 11 e Office instalados.",
      tags: ["Windows 11", "Office", "Notebook ou PC"],
      message: "Olá! Vim pelo site e quero uma máquina para home office.",
    },
    {
      id: "gamer",
      icon: "gamepad",
      title: "Gamer",
      description: "PCs com placa de vídeo dedicada e RGB, prontos para rodar seus jogos favoritos.",
      tags: ["GeForce GTX", "SSD", "RGB"],
      message: "Olá! Vim pelo site e quero um PC Gamer.",
    },
    {
      id: "sublimacao",
      icon: "palette",
      title: "Sublimação e design",
      description: "Máquinas para quem trabalha com sublimação e criação, com CorelDRAW e Photoshop já instalados.",
      tags: ["CorelDRAW", "Photoshop", "Pronta para produzir"],
      message: "Olá! Vim pelo site e quero uma máquina para sublimação.",
    },
  ] satisfies Segment[],
};

// Fonte: áudio do cliente (18/12/2026): Dell e HP compactas, as que mais saem, para home office.
export const corporate = {
  eyebrow: "Corporativas · Home office",
  title: "Dell e HP compactas, prontas para trabalhar.",
  description:
    "As máquinas que mais saem aqui na loja: simples, econômicas e confiáveis. Ideais para home office, escritório e o balcão do seu delivery.",
  points: [
    "Compactas: ocupam pouco espaço na mesa",
    "Windows 11 e Office instalados",
    "Dell e HP, marcas corporativas de primeira linha",
    "Garantia de 1 ano",
    "Para empresas: várias unidades com a mesma configuração",
  ],
  photos: [
    {
      src: "/media/fotos/dell-i5-1080.webp",
      label: "Dell compacta",
      alt: "Computador Dell compacto ao lado de um monitor com a tela inicial do Windows 11, teclado e mouse na bancada da loja",
    },
    {
      src: "/media/fotos/hp-a8-windows-800.webp",
      label: "HP compacta",
      alt: "Computador HP compacto com monitor mostrando o Windows 11, teclado e mouse na bancada da loja",
    },
  ],
  message: "Olá! Vim pelo site e quero uma máquina corporativa (Dell ou HP compacta) para home office.",
  companyMessage: "Olá! Vim pelo site e quero um orçamento de máquinas corporativas para a minha empresa.",
};

// Endereço publicado a pedido da Guirro (áudio de 18/12/2026).
const storeQuery = "Rua Nhamundá, 311, Vila Matilde, São Paulo - SP, 03521-020";
export const store = {
  eyebrow: "Nossa loja",
  title: "Venha conhecer a Guirro.",
  description:
    "Na Vila Matilde, Zona Leste de São Paulo. Veja as máquinas funcionando na bancada, tire suas dúvidas e saia com o computador pronto.",
  street: "Rua Nhamundá, 311",
  district: "Vila Matilde",
  city: "São Paulo",
  state: "SP",
  postalCode: "03521-020",
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(storeQuery)}&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(storeQuery)}`,
  message: "Olá! Vim pelo site e quero passar na loja. Qual o melhor horário?",
};

// Fonte: pedido do cliente (21/12/2026): máquinas para quem tem delivery e usa iFood, 99Food, Keeta e PDV.
export const deliveryApps = {
  path: "/delivery",
  apps: ["iFood", "99Food", "Keeta", "PDV"],
  hero: {
    eyebrow: "Para o seu delivery",
    titleTop: "O computador do balcão",
    titleBottom: "que roda seu delivery.",
    description:
      "Dell e HP compactas para restaurante, lanchonete, pizzaria e mercado: receba os pedidos do iFood, 99Food e Keeta e use seu PDV na mesma máquina.",
    image: "/media/fotos/hp-a8-windows-800.webp",
    alt: "Computador HP compacto com monitor mostrando o Windows 11, teclado e mouse, ao lado de uma maquininha de cartão no balcão",
    message: "Olá! Vim pelo site e quero uma máquina para o meu delivery (iFood, 99Food, Keeta e PDV).",
  },
  banner: {
    eyebrow: "Tem delivery?",
    title: "Rode iFood, 99Food e Keeta na mesma máquina.",
    description: "Computadores compactos para o balcão, prontos para os aplicativos de pedido e o seu PDV.",
    cta: "Ver máquinas para delivery",
  },
  features: [
    {
      id: "apps",
      icon: "bag",
      title: "Pedidos dos aplicativos",
      description: "Gestor de pedidos do iFood, 99Food e Keeta abertos ao mesmo tempo, sem travar no horário de pico.",
    },
    {
      id: "pdv",
      icon: "receipt",
      title: "Seu sistema PDV",
      description: "Frente de caixa e pedidos de balcão no Windows 11, junto com os aplicativos.",
    },
    {
      id: "printer",
      icon: "printer",
      title: "Impressora de comandas",
      description: "Portas USB para impressora térmica, leitor de código de barras e o que mais o balcão pedir.",
    },
    {
      id: "compact",
      icon: "box",
      title: "Compacta para o balcão",
      description: "Dell e HP de linha corporativa: pequenas, silenciosas e feitas para ficar ligadas o dia todo.",
    },
    {
      id: "warranty",
      icon: "shield",
      title: "Garantia de 1 ano",
      description: "E manutenção aqui na loja se precisar. Seu delivery não pode parar.",
    },
    {
      id: "today",
      icon: "bike",
      title: "Entrega no mesmo dia",
      description: "Na Grande São Paulo, via motoboy. Comprou hoje, vende hoje.",
    },
  ],
  steps: [
    { id: "1", title: "Chame no WhatsApp", description: "Conte quais aplicativos e qual PDV você usa no seu delivery." },
    { id: "2", title: "Escolha a máquina", description: "A gente indica a Dell ou HP compacta certa para o seu movimento." },
    { id: "3", title: "Comece a vender", description: "Receba no mesmo dia na Grande SP, ligue no balcão e abra os pedidos." },
  ],
  faqs: [
    {
      q: "A máquina roda o gestor de pedidos do iFood?",
      a: "Sim. As máquinas vêm com Windows 11, que roda o gestor de pedidos do iFood e os portais do 99Food e do Keeta.",
    },
    {
      q: "Dá para usar iFood, 99Food e Keeta ao mesmo tempo?",
      a: "Sim. Cada aplicativo fica aberto em sua janela ou aba, e você acompanha todos os pedidos no mesmo computador.",
    },
    {
      q: "Funciona com o meu sistema PDV?",
      a: "A maioria dos sistemas PDV roda em Windows. Diga no WhatsApp qual você usa que a gente confirma antes da compra.",
    },
    {
      q: "Consigo ligar a impressora de comandas?",
      a: "Sim. As máquinas têm portas USB para impressora térmica de pedidos e leitor de código de barras.",
    },
  ],
  disclaimer:
    "iFood, 99Food e Keeta são marcas de seus respectivos donos. A Guirro Informática vende os computadores e não tem vínculo com essas plataformas.",
  cta: {
    title: "Seu delivery merece uma máquina que não trava.",
    description: "Fale com a Guirro, conte como é o seu balcão e receba a máquina pronta hoje mesmo na Grande São Paulo.",
  },
};

// Janela de chat do WhatsApp (canto inferior direito).
export const chat = {
  name: "Guirro Informática",
  status: "Atendimento pelo WhatsApp",
  greeting: {
    default:
      "Olá! 👋 Somos a Guirro Informática. Conte o que você procura (PC gamer, computador completo, notebook ou manutenção) e a gente te ajuda a escolher. Como podemos ajudar?",
    delivery:
      "Olá! 👋 Somos a Guirro Informática. Quer uma máquina para rodar iFood, 99Food, Keeta e o seu PDV? Conte como é o seu delivery que a gente indica a ideal.",
  },
  quickReplies: {
    default: [
      { label: "PC Gamer", message: "Olá! Vim pelo site e quero um PC Gamer." },
      { label: "Computador completo", message: "Olá! Vim pelo site e quero um computador completo." },
      { label: "Máquina para delivery", message: "Olá! Vim pelo site e quero uma máquina para o meu delivery." },
      { label: "Para empresa", message: "Olá! Vim pelo site e quero um orçamento de máquinas para a minha empresa." },
      { label: "Manutenção", message: "Olá! Vim pelo site e quero um orçamento de manutenção." },
    ],
    delivery: [
      { label: "iFood, 99Food e Keeta", message: "Olá! Vim pelo site e quero uma máquina para rodar iFood, 99Food e Keeta." },
      { label: "Funciona com meu PDV?", message: "Olá! Vim pelo site e quero saber se a máquina funciona com o meu PDV." },
      { label: "Dell ou HP compacta", message: "Olá! Vim pelo site e quero uma Dell ou HP compacta para o balcão." },
    ],
  },
  start: "Iniciar conversa",
  placeholder: "Escreva sua mensagem",
};

export const products: Product[] = [
  {
    id: "pc-gamer",
    kicker: "Para jogar sem limites",
    title: "PC Gamer",
    description: "Gabinete com vidro e LED RGB, novo e lacrado, com teclado e mouse gamer.",
    bullets: ["Intel Core i5", "16 GB de RAM", "SSD de 1 TB", "NVIDIA GeForce GTX"],
    image: "/media/fotos/gamer-wide-1600.webp",
    alt: "PC gamer branco com vidro e LED RGB ao lado de um monitor rodando Fortnite, com teclado e mouse gamer na bancada da loja",
    icon: "gamepad",
    message: "Olá! Vim pelo site e quero saber mais sobre o PC Gamer.",
    layout: "feature",
  },
  {
    id: "pc-completo",
    kicker: "Estudo e trabalho",
    title: "PC Completo",
    description: "Dell e HP com monitor, teclado e mouse, Office e CorelDRAW instalados.",
    bullets: ["Intel Core i5 ou AMD A8", "8 GB de RAM", "Windows 11", "Monitor incluso"],
    image: "/media/fotos/hp-a8-windows-800.webp",
    alt: "Computador completo HP com monitor mostrando o Windows 11, teclado e mouse na bancada da loja",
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

const wa = (title: string) => `Olá! Vim pelo site e tenho interesse no ${title}.`;

// Fonte: flyers e fotos enviados pela Guirro em 16/12/2026.
export const offers: Offer[] = [
  {
    id: "gamer-i5",
    tag: "PC Gamer",
    title: "PC Gamer Core i5",
    photo: "/media/fotos/gamer-fortnite-1080.webp",
    photoSm: "/media/fotos/gamer-fortnite-640.webp",
    alt: "PC gamer branco com vidro lateral e LED RGB ao lado de um monitor rodando Fortnite, com teclado e mouse gamer",
    specs: ["Intel Core i5", "16 GB de RAM", "SSD de 1 TB", "NVIDIA GeForce GTX", "Windows 11"],
    includes: ["Teclado e mouse gamer", "Gabinete personalizado com RGB"],
    games: ["Fortnite", "GTA V", "Roblox", "Minecraft", "CrossFire"],
    payment: "Até 10x sem juros",
    video: "/media/destaque.mp4",
    poster: "/media/destaque-poster.webp",
    message: wa("PC Gamer Core i5"),
  },
  {
    id: "hp-i5",
    tag: "Computador completo",
    title: "HP Core i5 Completo",
    photo: "/media/fotos/hp-i5-roblox-1080.webp",
    photoSm: "/media/fotos/hp-i5-roblox-640.webp",
    alt: "Computador HP torre com monitor LG rodando Roblox, teclado e mouse sobre a bancada da loja",
    specs: ["Intel Core i5", "8 GB de RAM", "Windows 11"],
    includes: ["Monitor", "Teclado e mouse"],
    software: ["Office", "CorelDRAW", "Photoshop"],
    games: ["Roblox", "Minecraft"],
    payment: "Parcelamos no cartão",
    video: "/media/ofertas/natal-completo.mp4",
    poster: "/media/ofertas/natal-completo-poster.webp",
    message: wa("HP Core i5 Completo"),
  },
  {
    id: "hp-a8",
    tag: "Computador completo",
    title: "HP A8 Pro Completo",
    photo: "/media/fotos/hp-a8-roblox-1080.webp",
    photoSm: "/media/fotos/hp-a8-roblox-640.webp",
    alt: "Computador HP compacto com monitor LG rodando Roblox, teclado e mouse na bancada da loja",
    specs: ["AMD A8 Pro", "8 GB de RAM", "Placa de vídeo Radeon R7", "Windows 11"],
    includes: ["Monitor LED", "Teclado e mouse"],
    software: ["Office", "CorelDRAW"],
    games: ["Roblox", "Minecraft"],
    payment: "Aceitamos Visa, Mastercard e Elo",
    video: "/media/ofertas/hp-a10.mp4",
    poster: "/media/ofertas/hp-a10-poster.webp",
    message: wa("HP A8 Pro Completo"),
  },
  {
    id: "dell-i5",
    tag: "Computador completo",
    title: "Dell Core i5 Completo",
    photo: "/media/fotos/dell-i5-1080.webp",
    photoSm: "/media/fotos/dell-i5-640.webp",
    alt: "Computador Dell com monitor mostrando a área de trabalho do Windows 11, teclado e mouse na bancada da loja",
    specs: ["Intel Core i5", "Windows 11 original", "Saída HDMI"],
    includes: ['Monitor 19"', "Teclado e mouse", "Caixa de som embutida"],
    software: ["Office", "CorelDRAW"],
    games: ["Roblox", "Minecraft"],
    payment: "Parcelamos no cartão",
    video: "/media/videos/dell-i5.mp4",
    poster: "/media/galeria/dell-i5-1080.webp",
    message: wa("Dell Core i5 Completo"),
  },
];

const shot = (id: string, title: string, caption: string, alt: string, extra: Partial<GalleryItem> = {}): GalleryItem => ({
  id,
  title,
  caption,
  image: `/media/galeria/${id}-1080.webp`,
  imageSm: `/media/galeria/${id}-640.webp`,
  alt,
  message: wa(title),
  ...extra,
});

// Fotos e vídeos reais da bancada, sem flyers.
export const gallery: GalleryItem[] = [
  shot("gamer-fortnite", "PC Gamer Core i5", "Gabinete com vidro e RGB, pronto para jogar.", "Gabinete gamer branco com vidro lateral, cooler e ventoinhas com LED RGB", {
    video: "/media/destaque.mp4",
    poster: "/media/destaque-poster.webp",
  }),
  shot("hp-i5-roblox", "HP Core i5 Completo", "Torre HP com monitor, rodando Roblox.", "Computador HP torre com monitor rodando Roblox na bancada da loja", {
    video: "/media/ofertas/natal-completo.mp4",
    poster: "/media/ofertas/natal-completo-poster.webp",
  }),
  shot("hp-a8-windows", "HP A8 Pro Completo", "Windows 11 instalado e pronto para usar.", "Computador HP compacto com monitor mostrando a área de trabalho do Windows 11"),
  shot("dell-i5", "Dell Core i5 Completo", "Testado na bancada antes da entrega.", "Computador Dell com monitor, teclado e mouse em teste na bancada", {
    video: "/media/videos/dell-i5.mp4",
    poster: "/media/galeria/dell-i5-1080.webp",
  }),
  shot("hp-a8-roblox", "HP A8 Pro Completo", "Roblox e Minecraft rodando no computador completo.", "Computador HP compacto com monitor rodando Roblox na bancada da loja", {
    video: "/media/ofertas/hp-a10.mp4",
    poster: "/media/ofertas/hp-a10-poster.webp",
  }),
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
    a: "Aceitamos cartões Visa, Mastercard e Elo. O PC Gamer sai em até 10x sem juros e os computadores completos também podem ser parcelados no cartão. Para outras formas de pagamento, fale com a gente no WhatsApp.",
  },
  {
    q: "Em quanto tempo recebo meu computador?",
    a: "Na Grande São Paulo, entregamos no mesmo dia via motoboy. Para outros estados, enviamos para todo o Brasil; consulte prazo e frete no WhatsApp.",
  },
  {
    q: "O computador já vem pronto para usar?",
    a: "Sim. Os computadores vêm com Windows 11, Office e CorelDRAW instalados (alguns modelos também com Photoshop), além de jogos como Roblox e Minecraft. Os modelos completos acompanham monitor, teclado e mouse.",
  },
  {
    q: "O PC Gamer roda Fortnite e GTA V?",
    a: "Sim. O PC Gamer com Intel Core i5, 16 GB de RAM, SSD de 1 TB e placa NVIDIA GeForce GTX já vem com Fortnite, GTA V, Roblox, Minecraft e CrossFire.",
  },
  {
    q: "Vocês atendem empresas?",
    a: "Sim. Somos uma empresa de TI especializada e montamos máquinas corporativas para escritórios, home office e call center, só com marcas de primeira linha como HP, Dell e Lenovo. Chame no WhatsApp para um orçamento.",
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
