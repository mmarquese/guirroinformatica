"use client";

// Adaptado de "Number Ticker" (danielpetho) — 21st.dev/danielpetho/number-ticker
import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

type NumberTickerProps = {
  value: number;
  decimals?: number;
  delay?: number;
  className?: string;
};

export function NumberTicker({ value, decimals = 0, delay = 0, className }: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 60, stiffness: 100 });
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const format = (n: number) =>
    new Intl.NumberFormat("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n);

  // Começa em zero só depois de hidratar: sem JS, o número final continua visível.
  useEffect(() => {
    if (!reduce && ref.current) ref.current.textContent = format(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => motionValue.set(value), delay * 1000);
    return () => clearTimeout(t);
  }, [inView, reduce, value, delay, motionValue]);

  useEffect(
    () =>
      spring.on("change", (latest) => {
        if (ref.current) ref.current.textContent = format(Number(latest.toFixed(decimals)));
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [spring, decimals],
  );

  return (
    <span ref={ref} className={cn("inline-block tabular-nums", className)}>
      {format(value)}
    </span>
  );
}
