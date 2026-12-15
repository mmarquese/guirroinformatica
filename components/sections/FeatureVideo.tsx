"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { media } from "@/lib/content";

/** Vídeo que se expande até ocupar a tela conforme a rolagem. */
export function FeatureVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const inset = useTransform(scrollYProgress, [0, 0.55], reduce ? [0, 0] : [14, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.55], reduce ? [0, 0] : [36, 0]);
  const clipPath = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${i}% ${i}% ${i}% round ${r}px)`);
  const scale = useTransform(scrollYProgress, [0, 0.55], reduce ? [1, 1] : [1.18, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.3, 0.55], reduce ? [1, 1] : [0, 1]);
  const textY = useTransform(scrollYProgress, [0.3, 0.6], reduce ? [0, 0] : [40, 0]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.2], reduce ? [0, 0] : [1, 0]);

  // Só toca enquanto está na tela.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduce) {
      video.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <section ref={sectionRef} aria-labelledby="destaque-title" className="relative h-[220vh]">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath }}>
          <motion.video
            ref={videoRef}
            src={media.feature}
            poster={media.featurePoster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="size-full object-cover"
            style={{ scale }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/30" />
        </motion.div>

        <motion.p
          aria-hidden="true"
          className="absolute top-[9%] font-display text-xs font-semibold tracking-[0.3em] text-white/70 uppercase"
          style={{ opacity: introOpacity }}
        >
          Role para ver
        </motion.p>

        <motion.div className="relative z-10 max-w-4xl px-6 text-center" style={{ opacity: textOpacity, y: textY }}>
          <p className="text-xs font-semibold tracking-[0.22em] text-accent uppercase">Na bancada da Guirro</p>
          <h2
            id="destaque-title"
            className="mt-4 font-display text-[clamp(2.2rem,6vw,4.75rem)] leading-[1.02] font-extrabold text-balance text-white"
          >
            Testado antes de chegar até você.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-pretty text-text/80">
            Cada computador sai da loja ligado, configurado e rodando os seus jogos e programas.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
