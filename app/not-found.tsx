import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppButton } from "@/components/brand/WhatsAppButton";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";

export const metadata: Metadata = {
  title: "Página não encontrada | Guirro Informática",
  description: "A página que você procura não existe ou mudou de endereço.",
  // Sem canonical: a 404 não pode apontar para a home.
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="conteudo" className="relative isolate flex min-h-[80svh] items-center overflow-hidden px-5 pt-32 pb-20">
        <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" />
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-[clamp(5rem,18vw,9rem)] leading-none font-extrabold text-accent">404</p>
          <h1 className="mt-4 font-display text-[clamp(1.9rem,5vw,3rem)] leading-tight font-bold text-balance text-white">
            Essa página não existe.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg text-pretty text-muted">
            O endereço pode ter mudado. Volte para o início ou fale com a gente que ajudamos a encontrar.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-[15px] font-semibold text-white transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Voltar para o início
            </Link>
            <WhatsAppButton message="Olá! Vim pelo site e preciso de ajuda." variant="ghost">
              Falar no WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
