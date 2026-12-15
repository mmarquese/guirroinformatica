"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { hero } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";

/** Botão fixo do WhatsApp, aparece depois do topo da página. */
export function FloatingWhatsApp() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 600));

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappLink(hero.message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar no WhatsApp"
          className="fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-[#04210f] shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)] md:right-6 md:bottom-6 md:size-16"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-whatsapp" />
          <WhatsAppIcon className="relative size-7 md:size-8" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
