import { LogoMarquee } from "@/components/ui/logo-marquee";
import { brands, games } from "@/lib/content";

export function BrandMarquee() {
  return (
    <section aria-label="Marcas e jogos" className="relative border-y border-line bg-surface/30 py-8">
      <p className="sr-only">
        Trabalhamos com {brands.join(", ")}. Os PCs rodam {games.join(", ")}.
      </p>
      <div aria-hidden="true" className="space-y-5">
        <LogoMarquee
          duration={38}
          items={brands.map((b) => (
            <span key={b} className="font-display text-xl font-bold tracking-wide whitespace-nowrap text-white/55 md:text-2xl">
              {b}
            </span>
          ))}
        />
        <LogoMarquee
          reverse
          duration={32}
          items={games.map((g) => (
            <span key={g} className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-semibold whitespace-nowrap text-accent">
              <span className="size-1.5 rounded-full bg-accent" />
              Roda {g}
            </span>
          ))}
        />
      </div>
    </section>
  );
}
