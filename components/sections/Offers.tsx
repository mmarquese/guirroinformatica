"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { Check, Gamepad2, Play, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { MediaViewer, type ViewerItem } from "@/components/ui/media-viewer";
import { Reveal } from "@/components/ui/Reveal";
import { offers, type Offer } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";
import { SectionHeading } from "./SectionHeading";

function toViewer(offer: Offer): ViewerItem {
  return {
    id: offer.id,
    title: offer.title,
    caption: offer.specs.join(" · "),
    note: `Garantia de 1 ano · ${offer.payment}`,
    image: offer.photo,
    video: offer.video,
    poster: offer.poster,
    alt: offer.alt,
    message: offer.message,
  };
}

function OfferCard({ offer, index, onPlay }: { offer: Offer; index: number; onPlay: (o: Offer) => void }) {
  return (
    <Reveal delay={(index % 2) * 0.08} className="h-full">
      <article className="group relative h-full rounded-3xl border border-line p-1.5">
        <GlowingEffect spread={40} proximity={70} borderWidth={2} />
        <div className="relative grid h-full overflow-hidden rounded-[20px] bg-surface sm:grid-cols-[0.92fr_1.08fr]">
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-auto sm:min-h-[400px]">
            <Image
              src={offer.photoSm}
              alt={offer.alt}
              fill
              sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
            <span className="absolute top-3 left-3 rounded-full bg-bg/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              {offer.tag}
            </span>
            {offer.video && (
              <button
                type="button"
                onClick={() => onPlay(offer)}
                className="absolute bottom-3 left-3 inline-flex h-10 items-center gap-2 rounded-full bg-white/90 pr-4 pl-1.5 text-sm font-semibold text-bg shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.97]"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-primary text-white">
                  <Play className="size-3.5 translate-x-px fill-current" aria-hidden="true" />
                </span>
                Ver funcionando
                <span className="sr-only">: {offer.title}</span>
              </button>
            )}
          </div>

          <div className="flex flex-col p-6 md:p-7">
            <h3 className="font-display text-2xl font-bold text-white">{offer.title}</h3>

            <ul className="mt-4 space-y-2" aria-label="Configuração">
              {offer.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2.5 text-[15px] text-text/90">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
                  {spec}
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-muted uppercase">Acompanha</p>
            <ul className="mt-2 space-y-1.5">
              {offer.includes.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-text/85">
                  <Check className="size-4 shrink-0 text-whatsapp" strokeWidth={3} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-1.5 text-sm text-muted">
              {offer.software && (
                <p>
                  <span className="text-text/70">Programas:</span> {offer.software.join(", ")}
                </p>
              )}
              <p className="flex items-start gap-1.5">
                <Gamepad2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{offer.games.join(", ")}</span>
              </p>
            </div>

            <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
              <p className="text-xs leading-relaxed text-muted">
                <span className="flex items-center gap-1.5 font-semibold text-text/90">
                  <ShieldCheck className="size-4 text-accent" aria-hidden="true" />
                  Garantia de 1 ano
                </span>
                {offer.payment}
              </p>
              <a
                href={whatsappLink(offer.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-[#04210f] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgb(37_211_102/0.8)] active:scale-[0.97]"
              >
                <WhatsAppIcon className="size-4.5" />
                Quero este
                <span className="sr-only">: {offer.title}</span>
              </a>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Offers() {
  const [selected, setSelected] = useState<ViewerItem | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const play = useCallback((o: Offer) => setSelected(toViewer(o)), []);

  return (
    <section id="ofertas" aria-labelledby="ofertas-title" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden="true" className="absolute top-1/3 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="ofertas-title"
          eyebrow="Ofertas da semana"
          title="Escolha o seu. A gente entrega hoje."
          description="Computadores revisados na nossa bancada, com Windows 11 e programas instalados. Consulte valores e disponibilidade no WhatsApp."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {offers.map((offer, i) => (
            <OfferCard key={offer.id} offer={offer} index={i} onPlay={play} />
          ))}
        </div>
      </div>
      <MediaViewer item={selected} onClose={close} />
    </section>
  );
}
