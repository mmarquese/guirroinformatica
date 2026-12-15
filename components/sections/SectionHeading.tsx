import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", className, id }: SectionHeadingProps) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-accent uppercase">
        <span aria-hidden="true" className="h-px w-6 bg-accent" />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-4 font-display text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.05] font-bold text-balance text-white">
        {title}
      </h2>
      {description && (
        <p className={cn("mt-5 max-w-2xl text-lg text-pretty text-muted", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
