"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowDown, Check } from "lucide-react";
import { BeamsBackground } from "@/components/ui/beams-background";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";
import { hero, media } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

const CHIPS = [
  { label: "Intel Core i5", className: "left-[-6%] top-[16%]", delay: 1.0 },
  { label: "SSD 1 TB", className: "right-[-4%] top-[38%]", delay: 1.15 },
  { label: "NVIDIA GeForce", className: "left-[2%] bottom-[14%]", delay: 1.3 },
];

function Words({ text, delay }: { text: string; delay: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease: EASE }}
          >
            {word}
            {" "}
          </motion.span>
        </span>
      ))}
    </>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);

  // Inclinação 3D do PC conforme o mouse.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 md:pt-32"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      <BeamsBackground className="-z-10" />
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-bg" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.p
            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-accent uppercase"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {hero.eyebrow}
          </motion.p>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[1] font-extrabold tracking-tight text-balance text-white"
          >
            <Words text={hero.titleTop} delay={0.15} />
            <br />
            <span className="text-accent">
              <Words text={hero.titleBottom} delay={0.45} />
            </span>
          </h1>

          <motion.p
            className="mt-6 max-w-xl text-lg text-pretty text-muted md:text-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
          >
            {hero.description}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease: EASE }}
          >
            <WhatsAppButton message={hero.message} size="lg">
              Escolher meu computador
            </WhatsAppButton>
            <a
              href="#ofertas"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 font-semibold text-white backdrop-blur transition-[border-color,background-color] hover:border-accent/60 hover:bg-white/10"
            >
              Ver ofertas
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.ul
            className="mt-9 flex flex-wrap gap-x-6 gap-y-3"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 1.1 } } }}
          >
            {hero.badges.map((badge) => (
              <motion.li
                key={badge}
                className="flex items-center gap-2 text-sm font-medium text-text/90"
                variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
              >
                <span className="flex size-5 items-center justify-center rounded-full bg-primary/20 text-accent">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {badge}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[460px]"
          style={{ y: imageY, perspective: 1200 }}
        >
          <div aria-hidden="true" className="absolute inset-[8%] -z-10 rounded-full bg-primary/45 blur-[80px]" />
          <div aria-hidden="true" className="absolute inset-[20%] -z-10 rounded-full bg-accent/35 blur-[60px]" />
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
          >
            <div className={reduce ? "" : "animate-float"}>
              <div className="relative aspect-[780/1060] overflow-hidden rounded-[28px] border border-white/10 shadow-[0_40px_120px_-30px_rgb(30_123_255/0.7)] [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]">
                <Image
                  src={media.hero}
                  alt="Gabinete gamer branco com vidro lateral, cooler e ventoinhas com LED RGB, na bancada da loja"
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, (min-width: 640px) 380px, 300px"
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
          {CHIPS.map((chip) => (
            <motion.span
              key={chip.label}
              aria-hidden="true"
              className={`absolute ${chip.className} rounded-xl border border-white/15 bg-bg/70 px-3 py-2 font-display text-xs font-bold tracking-wide text-white shadow-lg backdrop-blur-md sm:text-sm`}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: chip.delay, type: "spring", stiffness: 260, damping: 18 }}
            >
              <span className="mr-1.5 inline-block size-1.5 -translate-y-px rounded-full bg-accent" />
              {chip.label}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
