"use client";

// Adaptado de "3D Carousel" (cult-ui) — 21st.dev/cult-ui/3d-carousel
import { memo, useEffect, useRef } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { Play } from "lucide-react";
import type { GalleryItem } from "@/lib/content";

type ThreeDCarouselProps = {
  items: GalleryItem[];
  onSelect: (item: GalleryItem) => void;
  /** Largura de cada face, em px. */
  faceWidth?: number;
  /** Mínimo de faces no cilindro; as ofertas se repetem até completar. */
  minFaces?: number;
};

export const ThreeDCarousel = memo(function ThreeDCarousel({
  items: offers,
  onSelect,
  faceWidth = 250,
  minFaces = 14,
}: ThreeDCarouselProps) {
  const reduce = useReducedMotion();
  const faces = Array.from({ length: Math.ceil(minFaces / offers.length) * offers.length }, (_, i) => ({
    offer: offers[i % offers.length],
    key: `${offers[i % offers.length].id}-${i}`,
  }));
  const faceCount = faces.length;
  const cylinderWidth = faceWidth * faceCount;
  const faceHeight = (faceWidth - 16) * (16 / 9) + 16;
  const radius = cylinderWidth / (2 * Math.PI);

  const rotation = useMotionValue(0);
  // Recuar o cilindro pelo raio deixa a face da frente em escala 1.
  const transform = useTransform(rotation, (v) => `translateZ(-${radius}px) rotateY(${v}deg)`);
  const dragging = useRef(false);
  const paused = useRef(false);
  const moved = useRef(0);

  // Giro automático lento, pausado no hover, durante o arrasto e com "reduzir movimento".
  useEffect(() => {
    if (reduce) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (!dragging.current && !paused.current) rotation.set(rotation.get() - dt * 0.006);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduce, rotation]);

  const step = (dir: 1 | -1) => {
    const snap = 360 / faceCount;
    const target = Math.round(rotation.get() / snap) * snap + dir * snap;
    animate(rotation, target, { type: "spring", stiffness: 120, damping: 22 });
  };

  return (
    <div
      className="relative flex w-full items-center justify-center overflow-hidden"
      style={{ perspective: "1600px", height: faceHeight + 80 }}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(1);
        if (e.key === "ArrowRight") step(-1);
      }}
    >
      <motion.div
        drag="x"
        dragElastic={0}
        dragMomentum={false}
        className="relative flex h-full origin-center cursor-grab items-center justify-center active:cursor-grabbing"
        style={{ transform, width: cylinderWidth, transformStyle: "preserve-3d" }}
        onDragStart={() => {
          dragging.current = true;
          moved.current = 0;
        }}
        onDrag={(_, info) => {
          moved.current += Math.abs(info.delta.x);
          rotation.set(rotation.get() + info.delta.x * 0.12);
        }}
        onDragEnd={(_, info) => {
          dragging.current = false;
          animate(rotation, rotation.get() + info.velocity.x * 0.04, {
            type: "spring",
            stiffness: 90,
            damping: 30,
            mass: 0.6,
          });
        }}
      >
        {faces.map(({ offer, key }, i) => (
          <div
            key={key}
            className="absolute flex items-center justify-center p-2"
            style={{
              width: faceWidth,
              transform: `rotateY(${i * (360 / faceCount)}deg) translateZ(${radius}px)`,
              backfaceVisibility: "hidden",
            }}
          >
            <button
              type="button"
              onClick={() => {
                if (moved.current < 6) onSelect(offer);
              }}
              aria-label={`Ver de perto: ${offer.title}`}
              className="group relative block aspect-[9/16] w-full overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_30px_60px_-30px_rgb(30_123_255/0.6)] transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/60"
            >
              <Image
                src={offer.imageSm}
                alt={offer.alt}
                fill
                sizes="260px"
                draggable={false}
                className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              {offer.video && (
                <span className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition-colors group-hover:bg-primary">
                  <Play className="size-4 translate-x-px fill-current" aria-hidden="true" />
                </span>
              )}
            </button>
          </div>
        ))}
      </motion.div>
    </div>
  );
});
