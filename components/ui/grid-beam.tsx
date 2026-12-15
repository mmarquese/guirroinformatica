"use client";

// Adaptado de "Background Grid Beam" — 21st.dev (feixes de luz correndo pelas linhas da grade)
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const CELL = 56;
// Feixes verticais (coluna da grade) e horizontais (linha da grade).
const BEAMS = [
  { dir: "v", at: 3, delay: 0, duration: 4.5 },
  { dir: "v", at: 9, delay: 1.6, duration: 5.5 },
  { dir: "v", at: 15, delay: 3.1, duration: 4.8 },
  { dir: "h", at: 2, delay: 0.8, duration: 6 },
  { dir: "h", at: 6, delay: 2.4, duration: 6.5 },
] as const;

export function GridBeam({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      {!reduce &&
        BEAMS.map((b, i) =>
          b.dir === "v" ? (
            <motion.span
              key={i}
              className="absolute top-0 h-24 w-px bg-gradient-to-b from-transparent via-accent to-transparent"
              style={{ left: b.at * CELL }}
              initial={{ y: "-10vh" }}
              animate={{ y: "110vh" }}
              transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: "linear", repeatDelay: 1.5 }}
            />
          ) : (
            <motion.span
              key={i}
              className="absolute left-0 h-px w-32 bg-gradient-to-r from-transparent via-primary to-transparent"
              style={{ top: b.at * CELL }}
              initial={{ x: "-20vw" }}
              animate={{ x: "120vw" }}
              transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
            />
          ),
        )}
    </div>
  );
}
