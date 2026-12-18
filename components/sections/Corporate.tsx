import Image from "next/image";
import { Briefcase, Check } from "lucide-react";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";
import { corporate } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Corporate() {
  return (
    <section id="corporativas" aria-labelledby="corporativas-title" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-25 [mask-image:radial-gradient(ellipse_at_right,#000_10%,transparent_60%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <SectionHeading
            id="corporativas-title"
            eyebrow={corporate.eyebrow}
            title={corporate.title}
            description={corporate.description}
          />
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-3">
              {corporate.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-text/90">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton message={corporate.message}>Quero uma corporativa</WhatsAppButton>
            <WhatsAppButton message={corporate.companyMessage} variant="ghost">
              Orçamento para empresa
            </WhatsAppButton>
          </Reveal>
        </div>

        <div className="relative grid grid-cols-2 gap-4 sm:gap-5">
          <div
            aria-hidden="true"
            className="absolute inset-[10%] -z-10 rounded-full bg-primary/25 blur-[80px]"
          />
          {corporate.photos.map((photo, i) => (
            <Reveal key={photo.src} delay={0.1 + i * 0.12} className={i === 1 ? "mt-12 sm:mt-16" : ""}>
              <figure className="group relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_80px_-40px_rgb(30_123_255/0.7)]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 300px, 45vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/90 to-transparent" />
                <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-bg/70 px-3 py-1.5 font-display text-sm font-bold text-white backdrop-blur-md sm:bottom-4 sm:left-4">
                  <Briefcase className="size-3.5 text-accent" aria-hidden="true" />
                  {photo.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
