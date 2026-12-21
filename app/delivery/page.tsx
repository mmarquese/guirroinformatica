import type { Metadata } from "next";
import { DeliveryHero } from "@/components/delivery/DeliveryHero";
import { DeliveryCta, DeliveryFaq, DeliveryFeatures, DeliverySteps } from "@/components/delivery/DeliverySections";
import { Corporate } from "@/components/sections/Corporate";
import { FloatingWhatsApp } from "@/components/sections/FloatingWhatsApp";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Store } from "@/components/sections/Store";

const title = "Computador para delivery: iFood, 99Food, Keeta e PDV | Guirro Informática";
const description =
  "Dell e HP compactas para o balcão do seu delivery: receba pedidos do iFood, 99Food e Keeta e use seu PDV na mesma máquina. Garantia de 1 ano e entrega no mesmo dia na Grande São Paulo.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/delivery" },
  openGraph: { title, description, url: "/delivery" },
  twitter: { title, description },
};

export default function DeliveryPage() {
  return (
    <>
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
