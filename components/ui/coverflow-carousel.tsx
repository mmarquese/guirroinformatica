"use client";

// Adaptado de "Coverflow Carousel" (smoothui) — 21st.dev/educlopez/coverflow-carousel
import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { GalleryItem } from "@/lib/content";

type CoverflowCarouselProps = {
  items: GalleryItem[];
  onSelect: (item: GalleryItem) => void;
};

const CARD_W = 220;

export function CoverflowCarousel({
  items: offers, onSelect }: CoverflowCarouselProps) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const go = (i: number) => setIndex(Math.max(0, Math.min(offers.length - 1, i)));

  return (
    <div className="relative" role="region" aria-roledescription="carrossel" aria-label="Fotos da loja">
      <motion.div
        className="relative mx-auto flex h-[430px] touch-pan-y items-center justify-center"
        style={{ perspective: 900 }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={(_, info) => {
          if (info.offset.x < -50 || info.velocity.x < -400) go(index + 1);
          else if (info.offset.x > 50 || info.velocity.x > 400) go(index - 1);
        }}
      >
        {offers.map((offer, i) => {
          const offset = i - index;
          const abs = Math.abs(offset);
          if (abs > 2) return null;
          const active = offset === 0;
          return (
            <motion.button
              key={offer.id}
              type="button"
              aria-label={active ? `Ver de perto: ${offer.title}` : `Ir para: ${offer.title}`}
              aria-current={active || undefined}
              tabIndex={abs > 1 ? -1 : 0}
              onClick={() => (active ? onSelect(offer) : go(i))}
              className="absolute aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_24px_50px_-20px_rgb(0_0_0/0.8)]"
              style={{ width: CARD_W, zIndex: 10 - abs }}
              initial={false}
              animate={{
                x: offset * (CARD_W * 0.58),
                rotateY: offset * -38,
                scale: active ? 1 : 0.82,
                opacity: abs > 1 ? 0.35 : 1,
                filter: active ? "brightness(1)" : "brightness(0.55)",
              }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }}
            >
              <Image
                src={offer.imageSm}
                alt={offer.alt}
                fill
                sizes="220px"
                draggable={false}
                className="pointer-events-none object-cover"
              />
              {active && offer.video && (
                <span className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-primary text-white">
                  <Play className="size-4 translate-x-px fill-current" aria-hidden="true" />
                </span>
              )}
            </motion.button>
          );
        })}
      </motion.div>

      <div className="mt-6 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Foto anterior"
          className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-text transition-colors hover:border-accent/60 disabled:opacity-30"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <p className="min-w-16 text-center text-sm text-muted tabular-nums" aria-live="polite">
          {index + 1} / {offers.length}
        </p>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === offers.length - 1}
          aria-label="Próxima foto"
          className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-text transition-colors hover:border-accent/60 disabled:opacity-30"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
