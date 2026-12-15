import { WhatsAppButton } from "@/components/brand/WhatsAppButton";
import { GridBeam } from "@/components/ui/grid-beam";
import { Reveal } from "@/components/ui/Reveal";
import { finalCta } from "@/lib/content";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative px-3 py-12 md:px-8 md:py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-primary/25 bg-gradient-to-b from-surface-2 to-surface px-6 py-20 text-center md:py-28">
        <GridBeam />
        <div aria-hidden="true" className="absolute -top-40 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full bg-primary/35 blur-[120px]" />
        <Reveal className="relative">
          <h2
            id="cta-title"
            className="mx-auto max-w-4xl font-display text-[clamp(2.1rem,5.6vw,4.5rem)] leading-[1.03] font-extrabold text-balance text-white"
          >
            {finalCta.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-pretty text-text/80">{finalCta.description}</p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <WhatsAppButton message={finalCta.message} size="lg" className="w-full max-w-xs sm:w-auto sm:max-w-none">
              Falar com a Guirro
            </WhatsAppButton>
            <p className="text-sm text-muted tabular-nums">WhatsApp {WHATSAPP_DISPLAY}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
