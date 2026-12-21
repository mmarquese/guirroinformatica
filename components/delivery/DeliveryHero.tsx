"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Check } from "lucide-react";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";
import { BeamsBackground } from "@/components/ui/beams-background";
import { deliveryApps as delivery } from "@/lib/content";
import { OrderFeed } from "./OrderFeed";

const EASE = [0.22, 1, 0.36, 1] as const;
const POINTS = ["Garantia de 1 ano", "Entrega no mesmo dia na Grande SP", "Dell e HP compactas"];

export function DeliveryHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const { hero, apps } = delivery;

  return (
    <section
      id="inicio"
      ref={ref}
      aria-labelledby="delivery-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 md:pt-32"
    >
      <BeamsBackground className="-z-10" />
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-bg" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <motion.p
            className="inline-flex items-center gap-2 rounded-full border border-highlight/30 bg-highlight/10 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-highlight uppercase"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            id="delivery-title"
            className="mt-6 font-display text-[clamp(2.4rem,5vw,4.3rem)] leading-[1.03] font-extrabold tracking-tight text-balance text-white"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          >
            {hero.titleTop} <span className="text-accent">{hero.titleBottom}</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-lg text-pretty text-text/80"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          >
            {hero.description}
          </motion.p>

          <motion.ul
            className="mt-7 flex flex-wrap gap-2"
            aria-label="Funciona com"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } } }}
          >
            {apps.map((app) => (
              <motion.li
                key={app}
                variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } }}
                className="rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 font-display text-sm font-bold text-white"
              >
                {app}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          >
            <WhatsAppButton message={hero.message} size="lg">
              Quero a máquina do meu delivery
            </WhatsAppButton>
          </motion.div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {POINTS.map((p) => (
              <li key={p} className="inline-flex items-center gap-2">
                <Check className="size-4 text-accent" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <motion.div style={{ y: imageY }} className="relative mx-auto w-full max-w-[460px]">
          <div aria-hidden="true" className="absolute inset-[8%] -z-10 rounded-full bg-primary/35 blur-[90px]" />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 shadow-[0_40px_100px_-40px_rgb(30_123_255/0.8)]"
          >
            <Image src={hero.image} alt={hero.alt} fill priority sizes="(min-width: 1024px) 460px, 90vw" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-bg/30" />
          </motion.div>
          <div className="absolute bottom-5 -left-3 sm:-left-10">
            <OrderFeed />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
