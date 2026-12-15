import Image from "next/image";
import { ArrowUpRight, Cpu, Gamepad2, Laptop, Monitor } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { Reveal } from "@/components/ui/Reveal";
import { products, type Product } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

const ICONS = { gamepad: Gamepad2, monitor: Monitor, laptop: Laptop, cpu: Cpu };

const LAYOUT: Record<Product["layout"], string> = {
  feature: "md:col-span-4 md:row-span-2",
  tall: "md:col-span-2 md:row-span-2",
  normal: "md:col-span-3",
};

function ProductCard({ product, index }: { product: Product; index: number }) {
  const Icon = ICONS[product.icon];
  const hasImage = Boolean(product.image);
  return (
    <Reveal delay={index * 0.08} className={cn("h-full", LAYOUT[product.layout])}>
      <article className="group relative h-full rounded-3xl border border-line p-1.5">
        <GlowingEffect spread={42} proximity={70} borderWidth={2} />
        <div
          className={cn(
            "relative flex h-full flex-col overflow-hidden rounded-[20px] bg-surface",
            product.layout === "feature" && "min-h-[420px] md:min-h-[520px]",
            product.layout === "tall" && "min-h-[420px]",
          )}
        >
          {hasImage && (
            <>
              <Image
                src={product.image!}
                alt={product.alt!}
                fill
                sizes={product.layout === "feature" ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg via-bg/75 to-bg/10" />
            </>
          )}
          <div className={cn("relative mt-auto flex flex-col p-6 md:p-8", !hasImage && "h-full")}>
            <span className="flex size-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/15 text-accent">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <p className={cn("text-xs font-semibold tracking-[0.2em] text-accent uppercase", hasImage ? "mt-5" : "mt-6")}>
              {product.kicker}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">{product.title}</h3>
            <p className="mt-2 max-w-md text-text/75">{product.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {product.bullets.map((b) => (
                <li key={b} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-text/90 backdrop-blur">
                  {b}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(product.message)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group/link mt-6 inline-flex w-fit items-center gap-1.5 font-semibold text-white",
                !hasImage && "mt-auto pt-6",
              )}
            >
              <span className="border-b border-accent/50 pb-0.5 transition-colors group-hover/link:border-accent">
                Consultar no WhatsApp
              </span>
              <ArrowUpRight
                className="size-4 text-accent transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Products() {
  return (
    <section id="produtos" aria-labelledby="produtos-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="produtos-title"
          eyebrow="Produtos"
          title="Do PC gamer ao computador do escritório."
          description="Montamos, testamos e entregamos com tudo instalado. Você só escolhe o que combina com você."
        />
        <div className="mt-14 grid auto-rows-[minmax(0,auto)] grid-cols-1 gap-4 md:grid-cols-6 md:gap-5">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
