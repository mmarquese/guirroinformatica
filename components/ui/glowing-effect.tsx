"use client";

// Adaptado de "Glowing Effect" (Aceternity UI) — 21st.dev/aceternity/glowing-effect
import { memo, useEffect, useRef } from "react";
import { animate } from "motion/react";

type GlowingEffectProps = {
  /** Abertura do brilho, em graus. */
  spread?: number;
  /** Distância (px) fora do card em que o brilho já acende. */
  proximity?: number;
  /** Fração central do card em que o brilho apaga. */
  inactiveZone?: number;
  borderWidth?: number;
};

export const GlowingEffect = memo(function GlowingEffect({
  spread = 40,
  proximity = 64,
  inactiveZone = 0.01,
  borderWidth = 2,
}: GlowingEffectProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let last = { x: 0, y: 0 };

    const update = (x = last.x, y = last.y) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        last = { x, y };
        const { left, top, width, height } = el.getBoundingClientRect();
        const cx = left + width / 2;
        const cy = top + height / 2;
        if (Math.hypot(x - cx, y - cy) < 0.5 * Math.min(width, height) * inactiveZone) {
          el.style.setProperty("--active", "0");
          return;
        }
        const active =
          x > left - proximity && x < left + width + proximity && y > top - proximity && y < top + height + proximity;
        el.style.setProperty("--active", active ? "1" : "0");
        if (!active) return;

        const current = parseFloat(el.style.getPropertyValue("--start")) || 0;
        const target = (180 * Math.atan2(y - cy, x - cx)) / Math.PI + 90;
        const diff = ((target - current + 180) % 360) - 180;
        animate(current, current + diff, {
          duration: 2,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (v) => el.style.setProperty("--start", String(v)),
        });
      });
    };

    const onMove = (e: PointerEvent) => update(e.clientX, e.clientY);
    const onScroll = () => update();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [inactiveZone, proximity]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="glowing-edge"
      style={
        {
          "--spread": spread,
          "--start": 0,
          "--active": 0,
          "--glow-border": `${borderWidth}px`,
        } as React.CSSProperties
      }
    />
  );
});
