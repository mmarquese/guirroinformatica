import { BrandMarquee } from "@/components/sections/BrandMarquee";
import { FaqSection } from "@/components/sections/FaqSection";
import { FeatureVideo } from "@/components/sections/FeatureVideo";
import { FinalCta } from "@/components/sections/FinalCta";
import { Gallery } from "@/components/sections/Gallery";
import { FloatingWhatsApp } from "@/components/sections/FloatingWhatsApp";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Maintenance } from "@/components/sections/Maintenance";
import { Offers } from "@/components/sections/Offers";
import { Products } from "@/components/sections/Products";
import { Segments } from "@/components/sections/Segments";
import { Corporate } from "@/components/sections/Corporate";
import { DeliveryBanner } from "@/components/sections/DeliveryBanner";
import { Store } from "@/components/sections/Store";
import { SameDayDelivery } from "@/components/sections/SameDayDelivery";
import { Stats } from "@/components/sections/Stats";

export default function Home() {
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
        <Hero />
        <BrandMarquee />
        <Products />
        <Segments />
        <Corporate />
        <DeliveryBanner />
        <Offers />
        <Gallery />
        <FeatureVideo />
        <Maintenance />
        <Stats />
        <SameDayDelivery />
        <FaqSection />
        <Store />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
