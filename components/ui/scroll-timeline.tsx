"use client";

// Adaptado de "Scroll animated timeline" (ibrandify) — 21st.dev/ibrandify/scroll-timeline
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import type { Step } from "@/lib/content";
import { Reveal } from "./Reveal";

export function ScrollTimeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const glowTop = useTransform(scaleY, (v) => `${v * 100}%`);

  return (
    <ol ref={ref} className="relative space-y-10 pl-12 md:space-y-14">
      {/* Trilho e preenchimento conforme a rolagem */}
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[15px] w-px bg-line" />
      <motion.span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[15px] w-px origin-top bg-gradient-to-b from-accent via-primary to-primary"
        style={{ scaleY }}
      />
      <motion.span
        aria-hidden="true"
        className="absolute left-[11px] size-[9px] -translate-y-1/2 rounded-full bg-accent shadow-[0_0_16px_4px_rgb(34_211_238/0.6)]"
        style={{ top: glowTop }}
      />
      {steps.map((step, i) => (
        <li key={step.id} className="relative">
          <span
            aria-hidden="true"
            className="absolute top-1 -left-12 flex size-[31px] items-center justify-center rounded-full border border-primary/40 bg-bg font-display text-xs font-bold text-accent"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <Reveal delay={0.05}>
            <p className="text-xs font-semibold tracking-[0.2em] text-muted uppercase">{step.label}</p>
            <h3 className="mt-1 font-display text-xl font-bold text-white md:text-2xl">{step.title}</h3>
            <p className="mt-2 max-w-md text-muted">{step.description}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
