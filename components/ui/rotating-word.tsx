"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type RotatingWordProps = {
  words: string[];
  /** Tempo de cada palavra, em ms. */
  interval?: number;
  className?: string;
};

/** Troca a palavra em intervalos, com entrada de baixo para cima. Reserva a largura da maior palavra. */
export function RotatingWord({ words, interval = 2600, className }: RotatingWordProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce || words.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [reduce, words.length, interval]);

  return (
    <span className={cn("relative inline-grid align-bottom", className)}>
      {/* Palavras invisíveis reservam o espaço da maior, sem a linha pular. */}
      {words.map((w) => (
        <span key={w} className="invisible [grid-area:1/1]" aria-hidden="true">
          {w}
        </span>
      ))}
      <span className="overflow-hidden pb-[0.08em] [grid-area:1/1]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={words[index]}
            className="inline-block whitespace-nowrap"
            initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
