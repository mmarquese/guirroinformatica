// Adaptado de "Logo Marquee" — 21st.dev (letreiro infinito com pausa no hover)
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type LogoMarqueeProps = {
  items: ReactNode[];
  reverse?: boolean;
  duration?: number;
  className?: string;
};

export function LogoMarquee({ items, reverse = false, duration = 40, className }: LogoMarqueeProps) {
  const track = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className={cn(
        "flex shrink-0 items-center gap-[var(--marquee-gap)] pr-[var(--marquee-gap)]",
        reverse ? "animate-marquee-reverse" : "animate-marquee",
        "group-hover:[animation-play-state:paused]",
      )}
    >
      {items.map((item, i) => (
        <li key={i} className="shrink-0">
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn("group mask-fade-x flex overflow-hidden", className)}
      style={{ "--marquee-gap": "3rem", "--marquee-duration": `${duration}s` } as React.CSSProperties}
    >
      {track(false)}
      {track(true)}
    </div>
  );
}
