"use client";

// Adaptado de "Beams Background" (kokonutd) — 21st.dev/kokonutd/beams-background
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Beam = {
  x: number;
  y: number;
  width: number;
  length: number;
  angle: number;
  speed: number;
  opacity: number;
  hue: number;
  pulse: number;
  pulseSpeed: number;
};

function createBeam(width: number, height: number): Beam {
  return {
    x: Math.random() * width * 1.5 - width * 0.25,
    y: Math.random() * height * 1.5 - height * 0.25,
    width: 30 + Math.random() * 60,
    length: height * 2.5,
    angle: -35 + Math.random() * 10,
    speed: 0.5 + Math.random() * 1.1,
    opacity: 0.12 + Math.random() * 0.16,
    hue: 195 + Math.random() * 30, // azul elétrico → ciano
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: 0.02 + Math.random() * 0.03,
  };
}

type BeamsBackgroundProps = {
  className?: string;
  intensity?: "subtle" | "medium" | "strong";
};

const OPACITY = { subtle: 0.7, medium: 0.85, strong: 1 };

export function BeamsBackground({ className, intensity = "strong" }: BeamsBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let beams: Beam[] = [];
    let frame = 0;
    let visible = true;
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 768 ? 14 : 24;
      beams = Array.from({ length: count }, () => createBeam(w, h));
    };

    const resetBeam = (beam: Beam, index: number, total: number) => {
      const column = index % 3;
      const spacing = w / 3;
      beam.y = h + 100;
      beam.x = column * spacing + spacing / 2 + (Math.random() - 0.5) * spacing * 0.5;
      beam.width = 100 + Math.random() * 100;
      beam.speed = 0.5 + Math.random() * 0.4;
      beam.hue = 195 + (index * 30) / total;
      beam.opacity = 0.2 + Math.random() * 0.1;
    };

    const drawBeam = (beam: Beam) => {
      ctx.save();
      ctx.translate(beam.x, beam.y);
      ctx.rotate((beam.angle * Math.PI) / 180);
      const alpha = beam.opacity * (0.8 + Math.sin(beam.pulse) * 0.2) * OPACITY[intensity];
      const g = ctx.createLinearGradient(0, 0, 0, beam.length);
      g.addColorStop(0, `hsla(${beam.hue}, 90%, 60%, 0)`);
      g.addColorStop(0.1, `hsla(${beam.hue}, 90%, 60%, ${alpha * 0.5})`);
      g.addColorStop(0.4, `hsla(${beam.hue}, 90%, 60%, ${alpha})`);
      g.addColorStop(0.6, `hsla(${beam.hue}, 90%, 60%, ${alpha})`);
      g.addColorStop(0.9, `hsla(${beam.hue}, 90%, 60%, ${alpha * 0.5})`);
      g.addColorStop(1, `hsla(${beam.hue}, 90%, 60%, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(-beam.width / 2, 0, beam.width, beam.length);
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      beams.forEach((beam, i) => {
        if (!reduce) {
          beam.y -= beam.speed;
          beam.pulse += beam.pulseSpeed;
          if (beam.y + beam.length < -100) resetBeam(beam, i, beams.length);
        }
        drawBeam(beam);
      });
    };

    const loop = () => {
      if (visible) render();
      frame = requestAnimationFrame(loop);
    };

    resize();
    if (reduce) render();
    else frame = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) render();
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
    };
  }, [intensity]);

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 size-full blur-[30px]" />
      <div className="absolute inset-0 bg-bg/10 backdrop-blur-[40px]" />
    </div>
  );
}
