"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { SendHorizontal, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { chat } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";

type FloatingWhatsAppProps = {
  /** Saudação e atalhos da página. */
  variant?: "default" | "delivery";
};

/** Janela de chat do WhatsApp: botão fixo que abre uma conversa com saudação, atalhos e campo de mensagem. */
export function FloatingWhatsApp({ variant = "default" }: FloatingWhatsAppProps) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(true);
  const [seen, setSeen] = useState(false);
  const [text, setText] = useState("");
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 600));

  const greeting = chat.greeting[variant];
  const replies = chat.quickReplies[variant];
  const firstMessage = replies[0].message;

  // "Digitando..." por um instante antes da saudação, na primeira abertura.
  useEffect(() => {
    if (!open || !typing) return;
    const id = setTimeout(() => setTyping(false), reduce ? 0 : 900);
    return () => clearTimeout(id);
  }, [open, typing, reduce]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    // Só com mouse: no celular o foco abriria o teclado por cima da janela.
    if (open && !typing && window.matchMedia("(pointer: fine)").matches) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [open, typing]);

  const visible = scrolled || open;
  const send = (message: string) => {
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 md:right-6 md:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            role="dialog"
            aria-label={`Conversar com a ${chat.name} no WhatsApp`}
            className="w-[min(360px,calc(100vw-2rem))] origin-bottom-right overflow-hidden rounded-3xl border border-white/10 bg-surface shadow-[0_30px_80px_-20px_rgb(0_0_0/0.85)]"
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12, transition: { duration: 0.18 } }}
            transition={{ type: "spring", stiffness: 340, damping: 26 }}
          >
            {/* Cabeçalho */}
            <div className="relative flex items-center gap-3 bg-gradient-to-r from-primary to-[#1558c9] px-4 py-3.5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-bg ring-2 ring-white/25">
                <Logo markOnly className="h-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg leading-tight font-bold text-white">{chat.name}</span>
                <span className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-white/85">
                  <span className="relative flex size-2">
                    {!reduce && <span className="absolute inline-flex size-full animate-ping rounded-full bg-whatsapp opacity-70" />}
                    <span className="relative inline-flex size-2 rounded-full bg-whatsapp" />
                  </span>
                  {chat.status}
                </span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
                aria-label="Fechar conversa"
                className="flex size-10 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            {/* Conversa */}
            <div className="bg-bg/60 bg-grid px-4 pt-5 pb-4">
              <div className="min-h-[92px]" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  {typing ? (
                    <motion.div
                      key="typing"
                      className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-md bg-surface-2 px-4 py-3.5"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      aria-label="Digitando"
                    >
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="size-2 rounded-full bg-muted"
                          animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </motion.div>
                  ) : (
                    <motion.p
                      key="greeting"
                      className="rounded-2xl rounded-tl-md bg-surface-2 px-4 py-3.5 text-[15px] leading-relaxed text-text shadow-[0_8px_20px_-12px_rgb(0_0_0/0.8)]"
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {greeting}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Atalhos */}
              {!typing && (
                <motion.ul
                  className="mt-3 flex flex-wrap justify-end gap-2"
                  aria-label="Assuntos rápidos"
                  initial="hidden"
                  animate="show"
                  variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}
                >
                  {replies.map((r) => (
                    <motion.li key={r.label} variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }}>
                      <button
                        type="button"
                        onClick={() => send(r.message)}
                        className="rounded-full border border-accent/35 bg-accent/10 px-3.5 py-1.5 text-sm font-medium text-accent transition-colors hover:bg-accent/20 hover:text-white"
                      >
                        {r.label}
                      </button>
                    </motion.li>
                  ))}
                </motion.ul>
              )}
            </div>

            {/* Mensagem livre e botão principal */}
            <div className="space-y-3 border-t border-white/10 bg-surface px-4 py-4">
              <form
                className="flex items-center gap-2 rounded-full border border-white/10 bg-bg/70 py-1 pr-1 pl-4 focus-within:border-accent/50"
                onSubmit={(e) => {
                  e.preventDefault();
                  const msg = text.trim();
                  send(msg ? `Olá! Vim pelo site. ${msg}` : firstMessage);
                  setText("");
                }}
              >
                <label htmlFor={`${panelId}-msg`} className="sr-only">
                  {chat.placeholder}
                </label>
                <input
                  ref={inputRef}
                  id={`${panelId}-msg`}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={chat.placeholder}
                  autoComplete="off"
                  maxLength={300}
                  className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-white placeholder:text-muted focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Enviar pelo WhatsApp"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent transition-colors hover:bg-accent hover:text-bg"
                >
                  <SendHorizontal className="size-4" aria-hidden="true" />
                </button>
              </form>
              <a
                href={whatsappLink(firstMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp py-3.5 text-base font-bold text-[#04210f] shadow-[0_12px_30px_-10px_rgb(37_211_102/0.7)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <WhatsAppIcon className="size-5" />
                {chat.start}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {visible && (
          <motion.button
            ref={buttonRef}
            type="button"
            onClick={() => {
              setSeen(true);
              setOpen((v) => !v);
            }}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Fechar conversa do WhatsApp" : "Abrir conversa do WhatsApp"}
            className="relative flex size-14 items-center justify-center rounded-full bg-whatsapp text-[#04210f] shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)] md:size-16"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {!open && <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-whatsapp" />}
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "wa"}
                className="relative"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {open ? <X className="size-7" aria-hidden="true" /> : <WhatsAppIcon className="size-7 md:size-8" />}
              </motion.span>
            </AnimatePresence>
            {!seen && (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-[#ef4444] text-[11px] font-bold text-white ring-2 ring-bg"
              >
                1
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
