import { NumberTicker } from "@/components/ui/number-ticker";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { stats } from "@/lib/content";

export function Stats() {
  return (
    <section aria-label="Números da Guirro" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <li key={stat.id}>
              <Reveal delay={i * 0.08} className="h-full">
                <SpotlightCard className="h-full p-5 md:p-8">
                  <p className="font-display text-[clamp(2.4rem,6vw,4rem)] leading-none font-extrabold text-white">
                    {stat.prefix}
                    <NumberTicker value={stat.value} decimals={stat.decimals} delay={0.15 + i * 0.1} />
                    <span className="text-accent">{stat.suffix}</span>
                  </p>
                  <p className="mt-3 font-semibold text-white md:text-lg">{stat.label}</p>
                  <p className="mt-1 text-sm text-muted">{stat.detail}</p>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
