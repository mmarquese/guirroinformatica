"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Bike, Check } from "lucide-react";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";
import { Reveal } from "@/components/ui/Reveal";
import { delivery, media } from "@/lib/content";

const ROUTE = "M 20 150 C 90 40, 170 200, 250 110 S 380 30, 460 70";

export function SameDayDelivery() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "center 45%"] });
  const pathLength = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);
  const bikeOffset = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, 0]);

  return (
    <section ref={ref} aria-labelledby="entrega-title" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-highlight uppercase">
            <span aria-hidden="true" className="h-px w-6 bg-highlight" />
            {delivery.eyebrow}
          </p>
          <Reveal>
            <h2
              id="entrega-title"
              className="mt-4 font-display text-[clamp(2.2rem,5.4vw,4.25rem)] leading-[1.02] font-extrabold text-balance text-white"
            >
              {delivery.title}
            </h2>
            <p className="mt-5 max-w-lg text-lg text-pretty text-muted">{delivery.description}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {delivery.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2 font-medium text-text/90">
                  <Check className="size-4 text-highlight" strokeWidth={3} aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Rota desenhada pela rolagem, com a moto percorrendo o caminho */}
          <div className="relative mt-10 max-w-md" aria-hidden="true">
            <svg viewBox="0 0 480 190" className="w-full overflow-visible">
              <path d={ROUTE} fill="none" stroke="rgb(148 163 184 / 0.2)" strokeWidth="2" strokeDasharray="6 8" />
              <motion.path
                d={ROUTE}
                fill="none"
                stroke="url(#rota)"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ pathLength }}
              />
              <defs>
                <linearGradient id="rota" x1="0" x2="1">
                  <stop offset="0" stopColor="#1e7bff" />
                  <stop offset="1" stopColor="#facc15" />
                </linearGradient>
              </defs>
              <circle cx="20" cy="150" r="6" fill="#1e7bff" />
              <circle cx="460" cy="70" r="7" fill="#facc15" />
            </svg>
            <motion.div
              className="absolute top-0 left-0 flex size-10 items-center justify-center rounded-full bg-highlight text-bg shadow-[0_0_24px_rgb(250_204_21/0.6)]"
              style={{ offsetPath: `path("${ROUTE}")`, offsetDistance: bikeOffset, offsetRotate: "0deg" } as never}
            >
              <Bike className="size-5" />
            </motion.div>
            <div className="mt-2 flex justify-between text-xs font-semibold tracking-wider text-muted uppercase">
              <span>Loja Guirro</span>
              <span className="text-highlight">Sua casa, hoje</span>
            </div>
          </div>

          <WhatsAppButton message={delivery.message} className="mt-10">
            Quero receber hoje
          </WhatsAppButton>
        </div>

        <motion.div className="relative mx-auto w-full max-w-[520px]" style={{ y: imageY }}>
          <div aria-hidden="true" className="absolute inset-[10%] -z-10 rounded-full bg-highlight/20 blur-[90px]" />
          <div className="relative aspect-[1104/1424] overflow-hidden rounded-[28px] border border-white/10 shadow-[0_40px_100px_-40px_rgb(30_123_255/0.8)]">
            <Image
              src={media.delivery}
              alt={delivery.alt}
              fill
              sizes="(min-width: 1024px) 520px, 92vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
