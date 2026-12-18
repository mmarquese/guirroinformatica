"use client";

import Image from "next/image";
import { motion, useReducedMotion, type MotionValue } from "motion/react";
import { media } from "@/lib/content";

// Medidas no sistema do recorte do gabinete (730 x 970 px).
const W = 730;
const H = 970;

/** Etiquetas ligadas às peças reais da foto. */
const CALLOUTS = [
  { id: "cpu", label: "Intel Core i5", part: [257, 268], side: "left", y: 170 },
  { id: "ram", label: "16 GB de RAM", part: [412, 240], side: "right", y: 120 },
  { id: "gpu", label: "GeForce GTX", part: [180, 442], side: "left", y: 540 },
  { id: "ssd", label: "SSD", part: [597, 530], side: "right", y: 640 },
] as const;

const ELBOW = { left: 46, right: W - 40 };
const ANCHOR = { left: -26, right: W + 26 };

type HeroShowcaseProps = {
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
};

export function HeroShowcase({ rotateX, rotateY }: HeroShowcaseProps) {
  const reduce = useReducedMotion();
  const caseSrc = media.heroCutout;

  return (
    <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[370px]" style={{ perspective: 1200 }}>
      {/* Luz ambiente que acompanha as cores do RGB */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-[6%] -z-10 rounded-full blur-[70px]"
        initial={{ backgroundColor: "#7c3aed", opacity: 0.55 }}
        animate={reduce ? undefined : { backgroundColor: ["#7c3aed", "#22d3ee", "#1e7bff", "#d946ef", "#7c3aed"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      <div aria-hidden="true" className="absolute inset-x-[18%] top-[30%] bottom-[30%] -z-10 rounded-full bg-accent/30 blur-[50px]" />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, scale: 0.92, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={reduce ? "" : "animate-float"}>
          <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
            <Image
              src={caseSrc}
              alt="Gabinete gamer branco com vidro lateral, cooler e ventoinhas com LED RGB"
              fill
              priority
              sizes="(min-width: 1024px) 370px, (min-width: 640px) 340px, 290px"
              className="object-contain drop-shadow-[0_30px_60px_rgb(30_123_255/0.45)]"
            />

            {/* Faixa de luz passando pelo vidro */}
            {!reduce && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  maskImage: `url(${caseSrc})`,
                  WebkitMaskImage: `url(${caseSrc})`,
                  maskSize: "100% 100%",
                  WebkitMaskSize: "100% 100%",
                }}
              >
                <motion.div
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent mix-blend-overlay"
                  style={{ skewX: -18 }}
                  initial={{ x: "-150%" }}
                  animate={{ x: "400%" }}
                  transition={{ duration: 1.6, delay: 2, repeat: Infinity, repeatDelay: 4.5, ease: "easeInOut" }}
                />
              </div>
            )}

            {/* Linhas das etiquetas */}
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${W} ${H}`}
              className="pointer-events-none absolute inset-0 hidden size-full overflow-visible sm:block"
            >
              {CALLOUTS.map((c, i) => {
                const [px, py] = c.part;
                const elbow = ELBOW[c.side];
                const anchor = ANCHOR[c.side];
                return (
                  <g key={c.id}>
                    <motion.path
                      d={`M ${px} ${py} L ${elbow} ${c.y} L ${anchor} ${c.y}`}
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth={1.4}
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: reduce ? 1 : 0, opacity: 0.9 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 1.2 + i * 0.18, ease: "easeInOut" }}
                    />
                    <circle cx={px} cy={py} r={7} fill="#22d3ee" />
                    {!reduce && (
                      <motion.circle
                        cx={px}
                        cy={py}
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth={2}
                        initial={{ r: 7, opacity: 0.8 }}
                        animate={{ r: 22, opacity: 0 }}
                        transition={{ duration: 1.8, delay: 1.2 + i * 0.18, repeat: Infinity, ease: "easeOut" }}
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Etiquetas (telas a partir de 640 px) */}
            {CALLOUTS.map((c, i) => (
              <motion.span
                key={c.id}
                aria-hidden="true"
                className="absolute hidden rounded-xl border border-white/15 bg-bg/80 px-3 py-1.5 font-display text-sm font-bold whitespace-nowrap text-white shadow-lg backdrop-blur-md sm:block"
                style={{
                  left: `${(ANCHOR[c.side] / W) * 100}%`,
                  top: `${(c.y / H) * 100}%`,
                  translateX: c.side === "left" ? "-100%" : "0%",
                  translateY: "-50%",
                }}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.7 + i * 0.18, type: "spring", stiffness: 260, damping: 18 }}
              >
                <span className="mr-1.5 inline-block size-1.5 -translate-y-px rounded-full bg-accent" />
                {c.label}
              </motion.span>
            ))}
          </div>

          {/* Reflexo no "chão" */}
          <div aria-hidden="true" className="relative h-[60px] overflow-hidden sm:h-[80px]">
            <div
              className="absolute inset-x-0 top-0 opacity-50 blur-[1px]"
              // Espelhado no próprio centro: a base do gabinete fica no topo do reflexo.
              // A máscara vale no espaço local (antes do espelho), por isso "to top".
              style={{
                aspectRatio: `${W} / ${H}`,
                transform: "scaleY(-1)",
                maskImage: "linear-gradient(to top, rgb(0 0 0 / 0.45), transparent 22%)",
                WebkitMaskImage: "linear-gradient(to top, rgb(0 0 0 / 0.45), transparent 22%)",
              }}
            >
              <Image src={caseSrc} alt="" fill sizes="370px" className="object-contain" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Sombra elíptica sob o gabinete */}
      <div aria-hidden="true" className="absolute inset-x-[10%] bottom-[3%] -z-10 h-10 rounded-[50%] bg-primary/40 blur-2xl" />

      {/* No celular, as peças viram uma lista curta */}
      <ul className="mt-2 flex flex-wrap justify-center gap-2 sm:hidden" aria-label="Configuração do PC Gamer">
        {CALLOUTS.map((c) => (
          <li
            key={c.id}
            className="rounded-full border border-white/15 bg-bg/70 px-3 py-1 font-display text-xs font-bold text-white backdrop-blur"
          >
            <span className="mr-1.5 inline-block size-1.5 -translate-y-px rounded-full bg-accent" />
            {c.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
