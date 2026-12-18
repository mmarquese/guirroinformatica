import { MapPin, Navigation } from "lucide-react";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";
import { store } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Store() {
  return (
    <section id="loja" aria-labelledby="loja-title" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading id="loja-title" eyebrow={store.eyebrow} title={store.title} description={store.description} />
          <Reveal delay={0.1}>
            <address className="mt-8 flex items-start gap-4 rounded-2xl border border-line bg-surface/60 p-5 not-italic backdrop-blur-sm">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-accent ring-1 ring-primary/25">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <span className="text-text/90">
                <span className="block font-display text-lg font-bold text-white">{store.street}</span>
                {store.district}, {store.city} - {store.state}
                <span className="block text-muted tabular-nums">CEP {store.postalCode}</span>
              </span>
            </address>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={store.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-[15px] font-semibold text-white shadow-[0_10px_30px_-10px_rgb(30_123_255/0.8)] transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Navigation className="size-4" aria-hidden="true" />
              Como chegar
            </a>
            <WhatsAppButton message={store.message} variant="ghost">
              Combinar a visita
            </WhatsAppButton>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_40px_100px_-40px_rgb(30_123_255/0.6)]">
            <iframe
              src={store.mapEmbed}
              title={`Mapa da loja Guirro Informática em ${store.district}, ${store.city}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[4/3] w-full border-0 [filter:invert(0.9)_hue-rotate(180deg)_saturate(1.4)] lg:aspect-[16/11]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
