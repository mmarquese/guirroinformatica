// SEO: textos de busca e dados estruturados (schema.org) do site.
// Referências: Google Search Central — dados estruturados de LocalBusiness e Organization,
// e o guia de otimização para recursos de IA da Pesquisa (AI Overviews / AI Mode).
import { deliveryApps, faqs, site, store } from "@/lib/content";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

/** URL absoluta a partir de um caminho do site. */
export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

export const seo = {
  home: {
    title: "Loja de Informática na Zona Leste de SP | Guirro Informática",
    description:
      "Computadores Dell, HP e Lenovo, PC gamer, notebooks e manutenção na Vila Matilde, Zona Leste de São Paulo. Garantia de 1 ano e entrega no mesmo dia na Grande SP.",
    keywords: [
      "loja de informática Zona Leste",
      "loja de informática Vila Matilde",
      "computador completo São Paulo",
      "PC gamer São Paulo",
      "computador corporativo Dell HP",
      "computador para delivery",
      "manutenção de computador Zona Leste",
      "formatação de computador",
      "upgrade de computador",
    ],
  },
  delivery: {
    title: "Computador para Delivery: iFood, 99Food, Keeta e PDV | Guirro",
    description:
      "Dell e HP compactas para o balcão do seu delivery: receba pedidos do iFood, 99Food e Keeta e use seu PDV na mesma máquina. Garantia de 1 ano e entrega no mesmo dia na Grande SP.",
    keywords: [
      "computador para delivery",
      "computador para iFood",
      "computador para 99Food",
      "computador para Keeta",
      "computador para PDV",
      "computador para restaurante",
      "computador para lanchonete",
      "mini PC Dell HP balcão",
    ],
  },
};

const STORE_ID = absoluteUrl("/#loja-guirro");
const WEBSITE_ID = absoluteUrl("/#site");

/** Loja (LocalBusiness > ComputerStore) + site, presentes em todas as páginas. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ComputerStore",
        "@id": STORE_ID,
        name: site.name,
        alternateName: "Guirro",
        description: seo.home.description,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/media/logo-512.png"),
        image: [
          absoluteUrl("/media/og.jpg"),
          absoluteUrl("/media/fotos/gamer-wide-1600.webp"),
          absoluteUrl("/media/fotos/hp-a8-windows-800.webp"),
        ],
        telephone: `+${WHATSAPP_NUMBER}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: store.street,
          addressLocality: store.city,
          addressRegion: store.state,
          postalCode: store.postalCode,
          addressCountry: "BR",
        },
        hasMap: store.directions,
        areaServed: [
          { "@type": "AdministrativeArea", name: "Zona Leste de São Paulo" },
          { "@type": "City", name: "São Paulo" },
          { "@type": "AdministrativeArea", name: "Grande São Paulo" },
          { "@type": "Country", name: "Brasil" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: `+${WHATSAPP_NUMBER}`,
          availableLanguage: "pt-BR",
          areaServed: "BR",
        },
        currenciesAccepted: "BRL",
        paymentAccepted: "Cartão de crédito (Visa, Mastercard, Elo)",
        brand: ["Dell", "HP", "Lenovo"].map((name) => ({ "@type": "Brand", name })),
        knowsAbout: [
          "Computadores completos",
          "PC gamer",
          "Notebooks",
          "Computadores corporativos",
          "Computadores para delivery e PDV",
          "Manutenção e formatação de computadores",
          "Upgrade de memória, SSD e placa de vídeo",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Produtos e serviços",
          itemListElement: [
            { name: "PC Gamer", path: "/#produtos" },
            { name: "Computador completo com monitor", path: "/#produtos" },
            { name: "Notebooks", path: "/#produtos" },
            { name: "Computadores corporativos Dell e HP compactos", path: "/#corporativas" },
            { name: "Computador para delivery (iFood, 99Food, Keeta e PDV)", path: deliveryApps.path },
            { name: "Manutenção, formatação e upgrades", path: "/#manutencao" },
          ].map((item) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: item.name, url: absoluteUrl(item.path) },
          })),
        },
        sameAs: [site.instagram],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: site.name,
        url: absoluteUrl("/"),
        inLanguage: "pt-BR",
        publisher: { "@id": STORE_ID },
      },
    ],
  };
}

/** Perguntas frequentes da home. */
export function homeFaqJsonLd() {
  return faqJsonLd(faqs);
}

export function faqJsonLd(list: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Página de delivery: trilha de navegação + serviço oferecido pela loja. */
export function deliveryJsonLd() {
  const url = absoluteUrl(deliveryApps.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Computador para delivery", item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#servico`,
        name: "Computador para delivery: iFood, 99Food, Keeta e PDV",
        serviceType: "Venda de computadores para delivery",
        description: seo.delivery.description,
        url,
        image: absoluteUrl("/media/og-delivery.jpg"),
        provider: { "@id": STORE_ID },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Grande São Paulo" },
          { "@type": "Country", name: "Brasil" },
        ],
      },
    ],
  };
}
