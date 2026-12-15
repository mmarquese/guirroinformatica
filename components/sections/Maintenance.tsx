import { Wrench } from "lucide-react";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollTimeline } from "@/components/ui/scroll-timeline";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { maintenanceServices, steps } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Maintenance() {
  return (
    <section id="manutencao" aria-labelledby="manutencao-title" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="manutencao-title"
            eyebrow="Manutenção e upgrades"
            title="Seu computador lento? A gente resolve."
            description="Formatação, otimização e upgrades para deixar seu computador mais rápido, sem complicação."
          />
          <Reveal delay={0.1}>
            <SpotlightCard className="mt-10 p-6 md:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-accent">
                  <Wrench className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-bold text-white">Serviços</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {maintenanceServices.map((s) => (
                  <li key={s} className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-text/90">
                    {s}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.15}>
            <WhatsAppButton message="Olá! Vim pelo site e quero um orçamento de manutenção." className="mt-8">
              Pedir orçamento
            </WhatsAppButton>
          </Reveal>
        </div>

        <div>
          <p className="mb-8 text-xs font-semibold tracking-[0.22em] text-muted uppercase">Como funciona</p>
          <ScrollTimeline steps={steps} />
        </div>
      </div>
    </section>
  );
}
