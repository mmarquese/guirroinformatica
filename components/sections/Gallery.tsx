"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CoverflowCarousel } from "@/components/ui/coverflow-carousel";
import { MediaViewer, type ViewerItem } from "@/components/ui/media-viewer";
import { ThreeDCarousel } from "@/components/ui/three-d-carousel";
import { gallery, site, type GalleryItem } from "@/lib/content";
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

const toViewer = (g: GalleryItem): ViewerItem => ({ ...g });

/** Fotos e vídeos reais da bancada, em carrossel 3D (desktop) ou deslizante (celular). */
export function Gallery() {
  const [selected, setSelected] = useState<ViewerItem | null>(null);
  const desktop = useIsDesktop();
  const close = useCallback(() => setSelected(null), []);
  const select = useCallback((g: GalleryItem) => setSelected(toViewer(g)), []);

  return (
    <section aria-labelledby="galeria-title" className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="galeria-title"
          align="center"
          eyebrow="Na bancada da Guirro"
          title="Fotos reais, sem montagem."
          description={
            desktop === false
              ? "Deslize para ver os computadores na loja e toque para ver de perto."
              : "Arraste para girar e clique para ver de perto, em foto ou vídeo."
          }
        />
      </div>

      <div className="mt-10 md:mt-12">
        {desktop === null ? (
          <div className="h-[520px]" />
        ) : desktop ? (
          <ThreeDCarousel items={gallery} onSelect={select} />
        ) : (
          <CoverflowCarousel items={gallery} onSelect={select} />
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
            Mais fotos e vídeos em {site.instagramHandle}
          </span>
          <ArrowUpRight className="size-4 text-accent" aria-hidden="true" />
        </a>
      </p>

      <MediaViewer item={selected} eyebrow="Na bancada" cta="Perguntar no WhatsApp" onClose={close} />
    </section>
  );
}
