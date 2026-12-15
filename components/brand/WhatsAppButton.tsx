import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

type WhatsAppButtonProps = {
  message?: string;
  variant?: "solid" | "ghost";
  size?: "md" | "lg";
  className?: string;
  children?: ReactNode;
};

export function WhatsAppButton({
  message,
  variant = "solid",
  size = "md",
  className,
  children = "Chamar no WhatsApp",
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-[transform,background-color,box-shadow,border-color] duration-200 ease-out active:scale-[0.97]",
        size === "md" && "h-12 px-6 text-[15px]",
        size === "lg" && "h-14 px-8 text-base",
        variant === "solid" &&
          "bg-whatsapp text-[#04210f] shadow-[0_10px_30px_-10px_rgb(37_211_102/0.7)] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-12px_rgb(37_211_102/0.85)]",
        variant === "ghost" &&
          "border border-white/15 bg-white/5 text-text backdrop-blur hover:-translate-y-0.5 hover:border-accent/60 hover:bg-white/10",
        className,
      )}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      <span>{children}</span>
    </a>
  );
}
