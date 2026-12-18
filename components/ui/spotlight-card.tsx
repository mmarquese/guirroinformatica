"use client";

// Adaptado de "Spotlight Card / GlowCard" (jahed) — 21st.dev/jahed/spotlight-card
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  /** Classes do conteúdo interno (ex.: flex para alinhar o rodapé do card). */
  contentClassName?: string;
};

export function SpotlightCard({ children, className, contentClassName }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn(
        "group/spot relative overflow-hidden rounded-2xl border border-line bg-surface/70 backdrop-blur-sm",
        "transition-colors duration-300 hover:border-accent/30",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgb(34 211 238 / 0.14), transparent 45%)",
        }}
      />
      <div className={cn("relative", contentClassName)}>{children}</div>
    </div>
  );
}
