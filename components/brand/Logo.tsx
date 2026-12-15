"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

// Pixels que "saem" da tela do notebook, como no logo original.
const PIXELS = [
  { x: 30, y: 2, s: 7, c: "#7dd3fc" },
  { x: 22, y: 10, s: 7, c: "#f1f5f9" },
  { x: 30, y: 10, s: 7, c: "#1e7bff" },
  { x: 14, y: 18, s: 7, c: "#22d3ee" },
  { x: 22, y: 18, s: 7, c: "#1e7bff" },
  { x: 14, y: 26, s: 7, c: "#1e7bff" },
  { x: 6, y: 26, s: 7, c: "#f1f5f9" },
];

type LogoProps = {
  className?: string;
  /** Monta os pixels um a um ao aparecer. */
  animated?: boolean;
  /** Mostra só o símbolo, sem o nome. */
  markOnly?: boolean;
};

export function Logo({ className, animated = false, markOnly = false }: LogoProps) {
  const reduce = useReducedMotion();
  const animate = animated && !reduce;

  return (
    <svg
      viewBox={markOnly ? "0 0 52 46" : "0 0 214 46"}
      className={cn("h-9 w-auto", className)}
      role="img"
      aria-label="Guirro Informática"
    >
      {/* Notebook */}
      <g fill="none" stroke="#1e7bff" strokeWidth="3" strokeLinejoin="round">
        <path d="M6 14v20h40V14" />
        <path d="M1 38h50l-3 5H4z" fill="#1e7bff" stroke="none" />
      </g>
      {PIXELS.map((p, i) =>
        animate ? (
          <motion.rect
            key={i}
            x={p.x}
            y={p.y}
            width={p.s}
            height={p.s}
            rx="1"
            fill={p.c}
            initial={{ opacity: 0, scale: 0, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.25 + i * 0.08, type: "spring", stiffness: 380, damping: 18 }}
            style={{ transformOrigin: `${p.x + p.s / 2}px ${p.y + p.s / 2}px` }}
          />
        ) : (
          <rect key={i} x={p.x} y={p.y} width={p.s} height={p.s} rx="1" fill={p.c} />
        ),
      )}
      {!markOnly && (
        <g>
          <text
            x="60"
            y="29"
            fill="#f1f5f9"
            fontFamily="var(--font-exo), sans-serif"
            fontWeight="800"
            fontSize="27"
            letterSpacing="0.5"
          >
            GUIRRO
          </text>
          <line x1="60" y1="38.5" x2="72" y2="38.5" stroke="#22d3ee" strokeWidth="1.5" />
          <text
            x="76"
            y="42"
            fill="#7dd3fc"
            fontFamily="var(--font-inter), sans-serif"
            fontWeight="600"
            fontSize="9"
            letterSpacing="3.2"
          >
            INFORMÁTICA
          </text>
          <line x1="178" y1="38.5" x2="190" y2="38.5" stroke="#22d3ee" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}
