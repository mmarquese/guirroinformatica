import type { Metadata, Viewport } from "next";
import { Exo_2, Inter } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { site } from "@/lib/content";
import { seo, siteJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const exo = Exo_2({
  variable: "--font-exo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const { title, description, keywords } = seo.home;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Só o site publicado aparece no Google; versões de teste ficam de fora.
  robots: site.indexable
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
  title,
  description,
  keywords,
  applicationName: site.name,
  category: "shopping",
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
  // Código do Google Search Console (opcional): NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION na Vercel.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    url: "/",
    title,
    description,
    images: [{ url: "/media/og.jpg", width: 1200, height: 630, alt: "Guirro Informática: computadores prontos para usar" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/media/og.jpg"] },
  icons: { icon: "/icon.svg", apple: "/media/logo-512.png" },
};

export const viewport: Viewport = {
  themeColor: "#050b1a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${exo.variable}`}>
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
