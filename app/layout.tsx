import type { Metadata, Viewport } from "next";
import { Exo_2, Inter } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { site, store } from "@/lib/content";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const exo = Exo_2({
  variable: "--font-exo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const title = "Guirro Informática | Computadores, PC Gamer, Notebooks e Manutenção em SP";
const description =
  "Computadores completos e PCs gamer prontos para usar, com garantia de 1 ano, até 10x sem juros e entrega no mesmo dia na Grande São Paulo. Manutenção, formatação e upgrades. Enviamos para todo o Brasil.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Versão de revisão do cliente: fora do Google até o domínio final.
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  title,
  description,
  keywords: [
    "loja de informática São Paulo",
    "PC gamer",
    "computador completo",
    "manutenção de computador",
    "formatação",
    "upgrade de computador",
    "notebook",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title,
    description,
    images: [{ url: "/media/og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/media/og.jpg"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#050b1a",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ComputerStore",
  name: site.name,
  description,
  url: site.url,
  telephone: "+55 11 99970-7684",
  address: {
    "@type": "PostalAddress",
    streetAddress: store.street,
    addressLocality: store.city,
    addressRegion: store.state,
    postalCode: store.postalCode,
    addressCountry: "BR",
  },
  areaServed: [
    { "@type": "City", name: "São Paulo" },
    { "@type": "Country", name: "Brasil" },
  ],
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${exo.variable}`}>
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
