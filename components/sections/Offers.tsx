"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CoverflowCarousel } from "@/components/ui/coverflow-carousel";
import { OfferViewer } from "@/components/ui/offer-viewer";
import { ThreeDCarousel } from "@/components/ui/three-d-carousel";
import { offers, site, type Offer } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

function useIsDesktop() {
  const [desktop, setDesktop] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

export function Offers() {
  const [selected, setSelected] = useState<Offer | null>(null);
  const desktop = useIsDesktop();
  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="ofertas" aria-labelledby="ofertas-title" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 h-[520px] w-[900px] -translate-1/2 rounded-full bg-primary/20 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="ofertas-title"
          align="center"
          eyebrow="Ofertas"
          title="Direto do nosso Instagram."
          description={desktop === false ? "Deslize para ver as ofertas e toque para ver o vídeo." : "Arraste para girar e clique em uma oferta para ver o vídeo."}
        />
      </div>

      <div className="mt-10 md:mt-14">
        {desktop === null ? (
          <div className="h-[520px]" />
        ) : desktop ? (
          <ThreeDCarousel offers={offers} onSelect={setSelected} />
        ) : (
          <CoverflowCarousel offers={offers} onSelect={setSelected} />
        )}
      </div>

      <p className="mt-10 text-center">
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 font-semibold text-white"
        >
          <span className="border-b border-accent/50 pb-0.5 transition-colors group-hover:border-accent">
            Ver todas as ofertas em {site.instagramHandle}
          </span>
          <ArrowUpRight className="size-4 text-accent" aria-hidden="true" />
        </a>
      </p>

      <OfferViewer offer={selected} onClose={close} />
    </section>
  );
}
