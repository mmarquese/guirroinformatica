import { ArrowRight, BellRing } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { deliveryApps as delivery } from "@/lib/content";

/** Destaque na home que leva para a página de delivery. */
export function DeliveryBanner() {
  const { banner, apps, path } = delivery;
  return (
    <section aria-labelledby="delivery-banner-title" className="relative px-3 py-6 md:px-8 md:py-10">
      <Reveal>
        <a
          href={path}
          className="group relative mx-auto flex max-w-7xl flex-col gap-8 overflow-hidden rounded-[28px] border border-highlight/25 bg-gradient-to-br from-surface-2 via-surface to-bg p-7 transition-colors hover:border-highlight/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:flex-row md:items-center md:justify-between md:p-10"
        >
          <div aria-hidden="true" className="absolute -top-24 -right-16 size-72 rounded-full bg-highlight/15 blur-[90px]" />
          <div aria-hidden="true" className="absolute -bottom-24 left-10 size-72 rounded-full bg-primary/25 blur-[90px]" />
          <div className="relative">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-highlight uppercase">
              <BellRing className="size-4" aria-hidden="true" />
              {banner.eyebrow}
            </p>
            <h2
              id="delivery-banner-title"
              className="mt-3 max-w-2xl font-display text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.08] font-bold text-balance text-white"
            >
              {banner.title}
            </h2>
            <p className="mt-3 max-w-xl text-pretty text-muted">{banner.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Funciona com">
              {apps.map((app) => (
                <li key={app} className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-display text-sm font-bold text-white">
                  {app}
                </li>
              ))}
            </ul>
          </div>
          <span className="relative inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-highlight px-6 text-[15px] font-semibold text-bg transition-transform group-hover:translate-x-1 md:self-center">
            {banner.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </a>
      </Reveal>
    </section>
  );
}
