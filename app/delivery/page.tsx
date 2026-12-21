import type { Metadata } from "next";
import { DeliveryHero } from "@/components/delivery/DeliveryHero";
import { DeliveryCta, DeliveryFaq, DeliveryFeatures, DeliverySteps } from "@/components/delivery/DeliverySections";
import { Corporate } from "@/components/sections/Corporate";
import { FloatingWhatsApp } from "@/components/sections/FloatingWhatsApp";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Store } from "@/components/sections/Store";
import { deliveryApps, site } from "@/lib/content";
import { deliveryJsonLd, seo } from "@/lib/seo";

const { title, description, keywords } = seo.delivery;

export const metadata: Metadata = {
  title,
  description,
  keywords,
  alternates: { canonical: deliveryApps.path },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    url: deliveryApps.path,
    title,
    description,
    images: [{ url: "/media/og-delivery.jpg", width: 1200, height: 630, alt: "Computador HP compacto no balcão, pronto para o delivery" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/media/og-delivery.jpg"] },
};

export default function DeliveryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(deliveryJsonLd()) }} />
      <a
        href="#conteudo"
        className="sr-only z-[70] rounded-full bg-white px-4 py-2 font-semibold text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <DeliveryHero />
        <DeliveryFeatures />
        <DeliverySteps />
        <Corporate />
        <DeliveryFaq />
        <Store />
        <DeliveryCta />
      </main>
      <Footer />
      <FloatingWhatsApp variant="delivery" />
    </>
  );
}
