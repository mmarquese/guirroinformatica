"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BellRing } from "lucide-react";

// Pedidos de exemplo, só para ilustrar a máquina recebendo pedidos dos apps.
const ORDERS = [
  { app: "iFood", status: "Novo pedido", item: "2x X-Burguer + refri" },
  { app: "99Food", status: "Novo pedido", item: "Pizza grande calabresa" },
  { app: "Keeta", status: "Novo pedido", item: "Combo açaí 500 ml" },
  { app: "PDV", status: "Venda no balcão", item: "Marmitex + suco" },
  { app: "iFood", status: "Saiu para entrega", item: "Pedido #2048" },
];

/** Pilha de notificações de pedidos que entram em sequência sobre a foto. */
export function OrderFeed() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setTick((t) => t + 1), 2400);
    return () => clearInterval(id);
  }, [reduce]);

  // Mostra os 3 pedidos mais recentes; o mais novo em cima.
  const visible = [0, 1, 2].map((offset) => {
    const n = tick - offset;
    const i = ((n % ORDERS.length) + ORDERS.length) % ORDERS.length;
    return { key: n, ...ORDERS[i] };
  });

  return (
    <div aria-hidden="true" className="pointer-events-none flex w-[250px] flex-col gap-2 sm:w-[280px]">
      <AnimatePresence initial={false} mode="popLayout">
        {visible.map((o, idx) => (
          <motion.div
            key={o.key}
            layout
            initial={{ opacity: 0, y: -24, scale: 0.92 }}
            animate={{ opacity: 1 - idx * 0.28, y: 0, scale: 1 - idx * 0.04 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="flex items-center gap-3 rounded-2xl border border-white/15 bg-bg/80 px-3.5 py-2.5 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.9)] backdrop-blur-md"
          >
            <span className="relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <BellRing className="size-4" />
              {idx === 0 && !reduce && <span className="absolute inset-0 animate-ping rounded-xl bg-accent/25" />}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[11px] font-semibold tracking-[0.12em] text-accent uppercase">
                {o.app} · {o.status}
              </span>
              <span className="block truncate text-sm font-semibold text-white">{o.item}</span>
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
