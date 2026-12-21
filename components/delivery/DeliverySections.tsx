import { Bike, Box, Printer, Receipt, ShieldCheck, ShoppingBag } from "lucide-react";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { GridBeam } from "@/components/ui/grid-beam";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { deliveryApps as delivery } from "@/lib/content";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const ICONS = {
  bag: ShoppingBag,
  receipt: Receipt,
  printer: Printer,
  box: Box,
  shield: ShieldCheck,
  bike: Bike,
} as const;

export function DeliveryFeatures() {
  return (
    <section id="recursos" aria-labelledby="recursos-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="recursos-title"
          eyebrow="Tudo no mesmo computador"
          title="O que o balcão do seu delivery precisa."
          description="Aplicativos de pedido, PDV e impressora de comandas funcionando juntos, numa máquina compacta e confiável."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {delivery.features.map((f, i) => {
            const Icon = ICONS[f.icon as keyof typeof ICONS];
            return (
              <li key={f.id} className="h-full">
                <Reveal delay={0.06 * i} className="h-full">
                  <SpotlightCard className="h-full p-6">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/15 text-accent ring-1 ring-primary/25">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-white">{f.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.description}</p>
                  </SpotlightCard>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function DeliverySteps() {
  return (
    <section aria-labelledby="passos-title" className="relative border-y border-line bg-surface/30 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading id="passos-title" eyebrow="Como funciona" title="Em 3 passos, sua máquina no balcão." align="center" />
        <ol className="relative mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
          <div aria-hidden="true" className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-primary/0 via-accent/60 to-primary/0 md:block" />
          {delivery.steps.map((s, i) => (
            <li key={s.id} className="relative text-center">
              <Reveal delay={0.1 * i}>
                <span className="relative mx-auto flex size-14 items-center justify-center rounded-full border border-accent/40 bg-bg font-display text-xl font-extrabold text-accent shadow-[0_0_30px_-6px_rgb(34_211_238/0.6)]">
                  {s.id}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-muted">{s.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function DeliveryFaq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: delivery.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="duvidas" aria-labelledby="delivery-duvidas-title" className="relative py-24 md:py-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          id="delivery-duvidas-title"
          eyebrow="Dúvidas de quem tem delivery"
          title="Vai funcionar no meu balcão?"
          description="Se a sua dúvida não estiver aqui, chame no WhatsApp e conte como é o seu delivery."
        />
        <Reveal delay={0.1}>
          <FaqAccordion faqs={delivery.faqs} />
        </Reveal>
      </div>
    </section>
  );
}

export function DeliveryCta() {
  return (
    <section aria-labelledby="delivery-cta-title" className="relative px-3 py-12 md:px-8 md:py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-primary/25 bg-gradient-to-b from-surface-2 to-surface px-6 py-20 text-center md:py-28">
        <GridBeam />
        <div aria-hidden="true" className="absolute -top-40 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full bg-primary/35 blur-[120px]" />
        <Reveal className="relative">
          <h2
            id="delivery-cta-title"
            className="mx-auto max-w-4xl font-display text-[clamp(2.1rem,5.4vw,4.3rem)] leading-[1.03] font-extrabold text-balance text-white"
          >
            {delivery.cta.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-pretty text-text/80">{delivery.cta.description}</p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <WhatsAppButton message={delivery.hero.message} size="lg" className="w-full max-w-xs sm:w-auto sm:max-w-none">
              Falar com a Guirro
            </WhatsAppButton>
            <p className="text-sm text-muted tabular-nums">WhatsApp {WHATSAPP_DISPLAY}</p>
          </div>
        </Reveal>
      </div>
      <p className="mx-auto mt-8 max-w-3xl px-2 text-center text-xs text-muted/80">{delivery.disclaimer}</p>
    </section>
  );
}
