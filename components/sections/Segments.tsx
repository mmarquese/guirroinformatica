import { ArrowUpRight, Building2, Gamepad2, House, Palette, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { segments, type Segment } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";
import { SectionHeading } from "./SectionHeading";

const ICONS: Record<Segment["icon"], typeof Building2> = {
  building: Building2,
  home: House,
  gamepad: Gamepad2,
  palette: Palette,
};

export function Segments() {
  return (
    <section id="para-quem" aria-labelledby="para-quem-title" className="relative py-24 md:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/3 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_center,rgb(30_123_255/0.14),transparent_65%)]"
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="para-quem-title"
            eyebrow={segments.eyebrow}
            title={segments.title}
            description={segments.description}
          />
          <Reveal delay={0.1} className="shrink-0">
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface/60 px-5 py-4 backdrop-blur-sm">
              <ShieldCheck className="size-6 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-sm text-muted">
                <span className="block font-semibold text-white">Marcas de primeira linha</span>
                <span className="mt-1 flex gap-2" aria-label={segments.topBrands.join(", ")}>
                  {segments.topBrands.map((b) => (
                    <span key={b} className="font-display text-lg font-bold tracking-wide text-white/80">
                      {b}
                    </span>
                  ))}
                </span>
              </p>
            </div>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {segments.items.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <li key={item.id} className="h-full">
                <Reveal delay={0.08 * i} className="h-full">
                  <SpotlightCard className="h-full p-6" contentClassName="flex h-full flex-col">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/15 text-accent ring-1 ring-primary/25">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Destaques">
                      {item.tags.map((t) => (
                        <li key={t} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-text/85">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={whatsappLink(item.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent transition-colors hover:text-white focus-visible:text-white"
                    >
                      Pedir orçamento
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                      <span className="sr-only">para {item.title} pelo WhatsApp</span>
                    </a>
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
