# Plano de implementação — Site Guirro Informática

**Objetivo:** construir o site one-page animado da Guirro Informática, exportado como HTML estático, com todas as chamadas levando ao WhatsApp.

**Arquitetura:** Next.js (App Router) com `output: "export"`. Cada seção é um componente em `components/sections`, e todas leem de `lib/content.ts`. Os componentes do 21st.dev ficam em `components/ui`, com as cores trocadas pelos tokens da marca. As mídias do Instagram são convertidas por um script Node (`ffmpeg-static` + `sharp`) para `public/media`.

**Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS 4, motion, gsap, lenis, lucide-react, clsx, tailwind-merge, vitest, ffmpeg-static, sharp.

**Especificação:** `docs/specs/2026-12-15-site-guirro-design.md`

## Restrições globais

- Idioma do site: português do Brasil. Datas no formato DD/MM/AAAA; valores em reais.
- Sem endereço, CNPJ, nome de sócios ou reclamações no site.
- WhatsApp: `5511999707684`. Link no formato `https://wa.me/5511999707684?text=<mensagem codificada>`.
- Instagram: `https://www.instagram.com/guirroinformatica/`.
- Cores: bg #050B1A · surface #0B1630 · primary #1E7BFF · accent #22D3EE · highlight #FACC15 · whatsapp #25D366 · text #F1F5F9 · muted #94A3B8.
- Fontes: Exo 2 (títulos) e Inter (corpo), via `next/font/google`.
- Sem preços no site. Os compromissos comerciais usados são só os que a loja já divulga: garantia de 1 ano, até 10x sem juros, entrega no mesmo dia na Grande SP, envio para todo o Brasil.
- `prefers-reduced-motion`: sem Lenis, sem parallax, sem autoplay e contadores já no valor final.
- Largura suportada: 360 px a 1920 px.
- Mídias de origem: `../guirro-midia/raw` (fora do repositório, não versionadas).

---

### Tarefa 1: Projeto base, tokens da marca e utilitários

**Arquivos:**
- Criar: projeto com `create-next-app` (TypeScript, Tailwind, App Router, ESLint, sem `src/`, alias `@/*`)
- Modificar: `next.config.ts` (`output: "export"`, `images.unoptimized: true`)
- Modificar: `app/globals.css` (tokens `@theme` com as cores e fontes da marca, fundo e seleção)
- Modificar: `app/layout.tsx` (fontes, `lang="pt-BR"`, metadados de SEO e Open Graph)
- Criar: `lib/utils.ts` (`cn`)
- Criar: `vitest.config.ts`, script `test` no `package.json`

**Interfaces:**
- Produz: `cn(...inputs: ClassValue[]): string`; classes Tailwind `bg-bg`, `bg-surface`, `text-primary`, `text-accent`, `text-highlight`, `bg-whatsapp`, `text-muted`, `font-display`, `font-sans`.

- [ ] Passo 1: rodar `npx create-next-app@latest . --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm` dentro de `guirro-site` (a pasta já tem `docs/` e `.git`).
- [ ] Passo 2: instalar `motion gsap lenis lucide-react clsx tailwind-merge` e, em dev, `vitest ffmpeg-static sharp`.
- [ ] Passo 3: configurar export estático, tokens, fontes e metadados.
- [ ] Passo 4: `npm run build` gera `out/index.html` sem erros.
- [ ] Passo 5: commit `chore: projeto Next.js com tokens da marca`.

### Tarefa 2: Links de WhatsApp (TDD)

**Arquivos:**
- Criar: `lib/whatsapp.ts`
- Teste: `lib/whatsapp.test.ts`

**Interfaces:**
- Produz: `WHATSAPP_NUMBER = "5511999707684"`; `whatsappLink(message?: string): string`.

- [ ] Passo 1: escrever o teste.

```ts
import { describe, expect, it } from "vitest";
import { whatsappLink, WHATSAPP_NUMBER } from "./whatsapp";

describe("whatsappLink", () => {
  it("monta o link sem mensagem", () => {
    expect(whatsappLink()).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
  });
  it("codifica acentos e espaços da mensagem", () => {
    expect(whatsappLink("Olá! Quero o PC Gamer")).toBe(
      `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1!%20Quero%20o%20PC%20Gamer`,
    );
  });
  it("ignora mensagem só com espaços", () => {
    expect(whatsappLink("   ")).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
  });
});
```

- [ ] Passo 2: `npx vitest run lib/whatsapp.test.ts` falha ("Cannot find module").
- [ ] Passo 3: implementar.

```ts
export const WHATSAPP_NUMBER = "5511999707684";

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  const text = message?.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
```

- [ ] Passo 4: o teste passa.
- [ ] Passo 5: commit `feat: links de WhatsApp com mensagem`.

### Tarefa 3: Otimização das mídias

**Arquivos:**
- Criar: `scripts/optimize-media.mjs`
- Gera: `public/media/ofertas/<nome>-640.webp`, `<nome>-1080.webp`, `<nome>.mp4` (até 12 s, 720 px de largura, sem áudio, CRF 28), `<nome>-poster.webp`; `public/media/entrega-mesmo-dia.webp`; `public/media/destaque.mp4` (12 s recortados de `gamer-rgb-branco` ou do vídeo longo mais visual) e `public/media/destaque-poster.webp`.

**Interfaces:**
- Produz: os caminhos acima, consumidos por `lib/content.ts` (Tarefa 4).

- [ ] Passo 1: escrever o script. `sharp` para WebP (qualidade 78). `ffmpeg-static` com `-t 12 -an -vf scale=720:-2 -c:v libx264 -crf 28 -preset slow -movflags +faststart` para os vídeos. Poster = primeiro quadro do clipe (`-frames:v 1`), convertido para WebP.
- [ ] Passo 2: rodar `node scripts/optimize-media.mjs`. Cada vídeo deve ficar com até 3 MB e cada imagem de 1080 px com até 250 KB. Se passar, aumentar o CRF ou baixar a qualidade.
- [ ] Passo 3: commit `chore: mídias otimizadas do Instagram`.

### Tarefa 4: Conteúdo central (TDD de integridade)

**Arquivos:**
- Criar: `lib/content.ts`
- Teste: `lib/content.test.ts`

**Interfaces:**
- Produz:

```ts
export type Product = { id: string; title: string; description: string; bullets: string[]; image: string; message: string; span: "wide" | "tall" | "normal" };
export type Offer = { id: string; title: string; image: string; imageSm: string; video?: string; poster?: string; alt: string };
export type Step = { id: string; title: string; description: string; label: string };
export type Stat = { id: string; value: number; prefix?: string; suffix?: string; label: string; decimals?: number };
export type Faq = { q: string; a: string };
export const site: { name: string; instagram: string; region: string };
export const heroBadges: string[];
export const brands: string[];
export const products: Product[];
export const offers: Offer[];
export const maintenanceServices: string[];
export const steps: Step[];
export const stats: Stat[];
export const faqs: Faq[];
```

- [ ] Passo 1: teste que confere: todo `image`, `imageSm`, `video` e `poster` existe em `public/`; todo `alt` não é vazio; nenhum texto contém "R$" (sem preços); `faqs.length >= 6`; `ids` únicos.
- [ ] Passo 2: o teste falha (módulo inexistente).
- [ ] Passo 3: escrever o conteúdo com base nas legendas dos posts.
- [ ] Passo 4: o teste passa.
- [ ] Passo 5: commit `feat: conteúdo central do site`.

### Tarefa 5: Marca e componentes base

**Arquivos:**
- Criar: `components/brand/Logo.tsx` (SVG: notebook em linha + pixels quadrados em degradê azul→ciano + "GUIRRO" + "INFORMÁTICA" espaçado; prop `animated` monta os pixels com stagger)
- Criar: `components/brand/WhatsAppButton.tsx` (`<a>` com `href={whatsappLink(message)}`, `target="_blank"`, `rel="noopener"`; variantes `solid` e `ghost`; tamanhos `md` e `lg`)
- Criar: `components/providers/SmoothScroll.tsx` (Lenis + `gsap.ticker`; desligado com reduced motion; âncoras usam `lenis.scrollTo`)
- Criar: `components/ui/Reveal.tsx` (entrada com `motion` ao entrar na tela: opacidade + y 24 px + blur 6 px)

**Interfaces:**
- Produz: `<Logo className animated? />`, `<WhatsAppButton message? variant? size? className children />`, `<SmoothScroll>{children}</SmoothScroll>`, `<Reveal delay? className>{children}</Reveal>`.

- [ ] Passo 1: implementar os quatro arquivos.
- [ ] Passo 2: build sem erros; commit `feat: logo, botão de WhatsApp, rolagem suave`.

### Tarefa 6: Componentes do 21st.dev adaptados

**Arquivos (`components/ui/`):**
- `beams-background.tsx`: Beams Background (kokonutd), com tons de 200 a 230 (azul/ciano), sem o título interno, canvas do tamanho do container (não da janela), pausa quando fora da tela e com reduced motion.
- `logo-marquee.tsx`: faixa infinita em CSS (`@keyframes marquee`), máscara nas bordas, pausa no hover, `direction` `left|right`.
- `glowing-effect.tsx`: Glowing Effect (Aceternity), com o degradê trocado para azul #1E7BFF, ciano #22D3EE e branco.
- `three-d-carousel.tsx`: 3D Carousel (cult-ui), recebendo `items: Offer[]`, faces com proporção 4:5, overlay de tela cheia que mostra o vídeo quando houver.
- `coverflow-carousel.tsx`: Coverflow (smoothui), com botões próprios (ChevronLeft/Right) em vez do SmoothButton e cards 240×300.
- `scroll-timeline.tsx`: Scroll animated timeline (ibrandify), com linha em degradê azul→ciano e pontos que acendem.
- `number-ticker.tsx`: Number Ticker (danielpetho), com suporte a `decimals` e formatação pt-BR.
- `spotlight-card.tsx`: Spotlight Card (jahed), `glowColor` fixo azul.
- `grid-beam.tsx`: grade de linhas com feixes que percorrem as linhas (CSS + motion).
- `faq-accordion.tsx`: acordeão acessível (`button` com `aria-expanded`, painel com altura animada).

- [ ] Passo 1: criar cada arquivo com o código do 21st.dev e os tokens da marca.
- [ ] Passo 2: rodar a ferramenta `check` do 21st.dev nesses arquivos e corrigir o que se aplica.
- [ ] Passo 3: build sem erros; commit `feat: componentes do 21st.dev adaptados à marca`.

### Tarefa 7: Seções 1 a 4 (cabeçalho, hero, marcas, produtos)

**Arquivos (`components/sections/`):** `Header.tsx`, `Hero.tsx`, `BrandsMarquee.tsx`, `Products.tsx`; `app/page.tsx` monta as seções.

- Header: fixo; transparente no topo e vidro fosco depois de 24 px de rolagem; links-âncora; menu em tela cheia no celular com `AnimatePresence`.
- Hero: `BeamsBackground` + grade sutil; selo animado; título em 2 linhas com palavras entrando em sequência; 2 botões; 3 selos; à direita, o flyer do PC gamer em moldura com brilho, parallax de mouse (só em `pointer: fine`) e flutuação leve.
- BrandsMarquee: duas faixas (marcas e jogos) em direções opostas.
- Products: bento com 4 cards (PC Gamer largo, PC Completo alto, Notebooks, Peças e Upgrades); `GlowingEffect` na borda; imagem com zoom no hover; botão "Quero esse" com mensagem própria.

- [ ] Passo 1: implementar.
- [ ] Passo 2: conferir no navegador a 375 px e 1366 px.
- [ ] Passo 3: commit `feat: cabeçalho, hero, marcas e produtos`.

### Tarefa 8: Seções 5 a 9 (ofertas, vídeo em destaque, manutenção, números, entrega)

**Arquivos:** `Offers.tsx`, `FeatureVideo.tsx`, `Maintenance.tsx`, `Stats.tsx`, `SameDayDelivery.tsx`.

- Offers: `ThreeDCarousel` a partir de 768 px e `CoverflowCarousel` abaixo disso (decidido por `matchMedia`, com SSR mostrando o coverflow); legenda e botão de WhatsApp da oferta ativa.
- FeatureVideo: GSAP ScrollTrigger com `pin` e `scrub`: o vídeo começa em 60% da largura com cantos de 32 px e cresce até 100% com cantos de 0; o texto sobreposto entra no fim. No celular e com reduced motion: vídeo estático com cantos arredondados.
- Maintenance: lista de serviços em chips + `ScrollTimeline` com 5 etapas.
- Stats: 4 cards `SpotlightCard` com `NumberTicker` disparado por `useInView`: 1 ano, 10x, 4,6 ★, 27 estados.
- SameDayDelivery: imagem do post de entrega + caixas (`lucide Package`) flutuando com motion + texto e botão.

- [ ] Passo 1: implementar.
- [ ] Passo 2: conferir no navegador a 375 px e 1366 px.
- [ ] Passo 3: commit `feat: ofertas, vídeo, manutenção, números e entrega`.

### Tarefa 9: Seções 10 a 12 e botão flutuante

**Arquivos:** `Faq.tsx`, `FinalCta.tsx`, `Footer.tsx`, `components/brand/FloatingWhatsApp.tsx`; `app/sitemap.ts`, `app/robots.ts`; JSON-LD `ComputerStore` no `layout.tsx`.

- [ ] Passo 1: implementar.
- [ ] Passo 2: commit `feat: dúvidas, chamada final, rodapé e SEO`.

### Tarefa 10: Verificação final

- [ ] `npm test` passa.
- [ ] `npm run build` sem erros nem avisos de tipo.
- [ ] `check` do 21st.dev nas seções; corrigir.
- [ ] Servir `out/` e percorrer a página a 375, 768 e 1366 px no navegador embutido: sem rolagem horizontal, sem sobreposição, animações funcionando.
- [ ] Todos os botões de WhatsApp com número e mensagem corretos.
- [ ] Commit `chore: ajustes da verificação`.
