"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";
import { setScrollLocked } from "@/components/providers/SmoothScroll";

export type ViewerItem = {
  id: string;
  title: string;
  caption: string;
  note?: string;
  image: string;
  video?: string;
  poster?: string;
  alt: string;
  message: string;
};

type MediaViewerProps = {
  item: ViewerItem | null;
  /** Rótulo acima do título. */
  eyebrow?: string;
  cta?: string;
  onClose: () => void;
};

/** Tela cheia com o vídeo (ou a foto) e o botão para chamar no WhatsApp. */
export function MediaViewer({ item: offer, eyebrow = "Oferta", cta = "Quero este", onClose }: MediaViewerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!offer) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    setScrollLocked(true);
    return () => {
      window.removeEventListener("keydown", onKey);
      setScrollLocked(false);
      opener?.focus();
    };
  }, [offer, onClose]);

  return (
    <AnimatePresence>
      {offer && (
        <motion.div
          key={offer.id}
          role="dialog"
          aria-modal="true"
          aria-label={offer.title}
          data-lenis-prevent
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative flex max-h-full w-full max-w-[880px] flex-col items-center gap-6 md:flex-row md:items-center md:gap-10"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[9/16] h-[min(68dvh,640px)] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl md:h-[min(82dvh,680px)]">
              {offer.video ? (
                <video
                  src={offer.video}
                  poster={offer.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label={offer.alt}
                  className="size-full object-cover"
                />
              ) : (
                <Image src={offer.image} alt={offer.alt} fill sizes="400px" className="object-cover" />
              )}
            </div>
            <div className="flex max-w-sm flex-col items-center text-center md:items-start md:text-left">
              <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">{eyebrow}</p>
              <h3 className="mt-2 font-display text-3xl font-bold text-balance text-white md:text-4xl">{offer.title}</h3>
              <p className="mt-3 text-muted">{offer.caption}</p>
              {offer.note && <p className="mt-1 text-sm text-muted">{offer.note}</p>}
              <WhatsAppButton message={offer.message} className="mt-6">
                {cta}
              </WhatsAppButton>
            </div>
          </motion.div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
