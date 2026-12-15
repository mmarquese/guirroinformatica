# Site Guirro Informática — Especificação de design

Data: 15/12/2026
Status: aguardando revisão

## 1. Objetivo

Site institucional de uma página (one-page) para a Guirro Informática, loja de São Paulo que vende computadores completos, PCs gamer e notebooks, e faz manutenção e upgrades. O site deve causar impacto visual com animações, converter visitantes em conversas no WhatsApp e funcionar bem em celular e notebook.

**Critérios de sucesso**
- Toda chamada para ação leva ao WhatsApp da loja com uma mensagem pré-preenchida do produto ou serviço.
- O site funciona sem quebras de layout de 360 px a 1920 px de largura.
- Lighthouse mobile: Performance ≥ 85, Acessibilidade ≥ 95, SEO ≥ 95.
- Com "reduzir movimento" ativado no sistema, as animações pesadas são desligadas e o conteúdo continua completo.

## 2. Fontes de conteúdo

Todo o conteúdo vem de fontes públicas da própria empresa:
- Instagram @guirroinformatica: bio, legendas dos posts e 24 mídias (13 imagens e 11 vídeos), baixadas com autorização em `../guirro-midia/raw`.
- Perfil no Google e loja na Shopee: nota 4,6 com cerca de 1,9 mil avaliações.

**Dados que não entram no site:** endereço, CNPJ, nome de sócios e reclamações de terceiros.

## 3. Arquitetura técnica

| Item | Escolha |
|---|---|
| Framework | Next.js (App Router) com `output: "export"`, gerando HTML estático que roda em qualquer hospedagem |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS + tokens próprios da marca (seção 4) |
| Base de componentes | shadcn/ui + componentes do 21st.dev adaptados às cores da marca |
| Animação | `motion` (Framer Motion) para entrada e interação; GSAP + ScrollTrigger para sequências ligadas à rolagem; Lenis para rolagem suave |
| Imagens | `next/image` com `unoptimized` (exigência do export estático); as imagens são convertidas para WebP no build de mídia |
| Vídeos | MP4 H.264 comprimido + poster WebP, carregados só quando entram na tela |
| Ferramenta de mídia | `ffmpeg-static` (pacote npm, sem instalar ffmpeg no Windows) |

**Estrutura de pastas**
```
guirro-site/
  app/            layout.tsx, page.tsx, globals.css
  components/
    sections/     uma seção por arquivo (Hero, Marquee, Produtos, Ofertas, ...)
    ui/           componentes do 21st.dev/shadcn adaptados
    brand/        Logo.tsx (SVG), WhatsAppButton.tsx
  lib/
    content.ts    todo o texto, produtos, ofertas e FAQ (um único lugar para editar)
    whatsapp.ts   monta o link wa.me com a mensagem
  public/media/   imagens e vídeos otimizados
  scripts/        optimize-media.mjs (converte e comprime as mídias)
```

**Fronteiras:** as seções só leem de `lib/content.ts` e só usam componentes de `components/ui`. Trocar um texto ou preço é uma edição em `content.ts`, sem mexer em componentes.

## 4. Identidade visual

**Cores**, extraídas do logo e dos posts:

| Token | Cor | Uso |
|---|---|---|
| `bg` | #050B1A | fundo principal (azul-marinho quase preto) |
| `surface` | #0B1630 | cards e painéis |
| `primary` | #1E7BFF | azul elétrico da marca |
| `accent` | #22D3EE | ciano dos pixels do logo, brilhos |
| `highlight` | #FACC15 | destaque pontual ("10x sem juros", selos) |
| `whatsapp` | #25D366 | botões de WhatsApp |
| `text` / `muted` | #F1F5F9 / #94A3B8 | textos |

**Tipografia:** Exo 2 nos títulos (geométrica e tecnológica, combina com o logo) e Inter no corpo. As duas vêm do `next/font`, com suporte a acentos.

**Logo:** redesenho em SVG do logo atual (notebook com pixels + "GUIRRO" + "INFORMÁTICA"). O arquivo do perfil tem só 150 px, por isso o vetor.

**Linguagem visual:** fundo escuro com grade de linhas de rede, feixes de luz azul e ciano, brilho RGB nas bordas dos cards e vidro fosco (glassmorphism) nos painéis.

## 5. Seções da página

| # | Seção | Conteúdo | Componente / animação |
|---|---|---|---|
| 1 | Cabeçalho fixo | Logo, âncoras (Produtos, Ofertas, Manutenção, Dúvidas), botão WhatsApp | Fica translúcido ao rolar; menu em tela cheia no celular |
| 2 | Hero | Título "Computadores prontos para usar. Entregues hoje." + subtítulo + 2 botões (Ver ofertas / Chamar no WhatsApp) + selos (garantia 1 ano, 10x sem juros, entrega no mesmo dia) | Fundo [Beams Background](https://21st.dev/@kokonutd/components/beams-background) em azul/ciano; logo montado pixel a pixel; PC gamer com parallax ao mover o mouse; títulos entram palavra por palavra |
| 3 | Faixa de marcas e jogos | Intel, AMD, NVIDIA, Windows, Office, Roblox, Minecraft, Fortnite, GTA V | [Logo Marquee](https://21st.dev/@ddoemonn/components/logo-marquee) infinita, em duas direções |
| 4 | Linhas de produto | PC Gamer, PC Completo (Dell/HP), Notebooks, Peças e Upgrades | Grade [bento grid 01](https://21st.dev/@avanishverma4/components/bento-grid-01) + [Glowing Effect](https://21st.dev/@manuarora700/components/glowing-effect) na borda ao passar o mouse; cada card abre o WhatsApp com o produto |
| 5 | Ofertas do Instagram | Os flyers e vídeos reais da loja | [3D Carousel](https://21st.dev/@cult-ui/components/3d-carousel) no notebook; no celular vira [Coverflow](https://21st.dev/@educalvolpz/components/coverflow-carousel) com arrasto; vídeo toca ao passar o mouse e abre em tela cheia ao tocar |
| 6 | Vídeo em destaque | Um dos vídeos reais de produto, recortado em 10–15 s, em loop sem som | Abre a partir de um card pequeno e cresce até ocupar a tela conforme a rolagem (GSAP ScrollTrigger) |
| 7 | Manutenção | Formatação, otimização, instalação de sistema e programas, upgrades, limpeza | [Scroll animated timeline](https://21st.dev/@ibrandify/components/scroll-timeline): diagnóstico → orçamento → reparo → teste → entrega; a linha acende conforme a rolagem |
| 8 | Diferenciais em números | 1 ano de garantia · até 10x sem juros · entrega no mesmo dia na Grande SP · envio para todo o Brasil · nota 4,6 na Shopee | [Number Ticker](https://21st.dev/@danielpetho/components/basic-number-ticker) conta quando a seção aparece; cards com [Spotlight Card](https://21st.dev/@jahed/components/spotlight-card) |
| 9 | Entrega no mesmo dia | Faixa de destaque com o post do motoboy | Caixas animadas flutuando (motion) + imagem com máscara de brilho |
| 10 | Dúvidas frequentes | Garantia, formas de pagamento, prazo de entrega, envio para outros estados, programas instalados, manutenção | [FAQ Accordion](https://21st.dev/@scrollxui/components/frequently-asked-questions-with-accordion) com abertura suave |
| 11 | Chamada final | "Escolha seu computador hoje" + botão grande de WhatsApp + link do Instagram | Grade com feixes de luz ([Background Grid Beam](https://21st.dev/@minhxthanh/components/background-grid-beam)) |
| 12 | Rodapé | Logo, atendimento na Grande São Paulo e envio para todo o Brasil, Instagram, WhatsApp, © 2026 | Simples, sem animação |
| — | Botão flutuante | WhatsApp fixo no canto inferior direito | Pulso suave; esconde no topo da página |

## 6. Mídias

- **Imagens:** os 13 flyers viram WebP em 2 tamanhos (640 px e 1080 px de largura). São usados inteiros nas Ofertas, porque o texto faz parte da arte.
- **Vídeos curtos (6 × 4 s):** MP4 720p, sem áudio, em loop nas Ofertas.
- **Vídeos longos (5 × ~2 min):** são recortados em clipes de 10–15 s (720p, sem áudio, até ~3 MB) para o vídeo em destaque e os cards. O arquivo longo não vai para o site.
- **Logo:** redesenho em SVG (seção 4).
- **Fallback:** cada vídeo tem um poster WebP; sem JavaScript ou com conexão lenta, aparece o poster.

## 7. Responsividade

| Faixa | Comportamento |
|---|---|
| Celular (360–767 px) | Uma coluna; carrossel 3D vira coverflow com arrasto; parallax do mouse desligado; vídeo em destaque sem efeito de expansão; menu em tela cheia |
| Tablet (768–1023 px) | Grade de 2 colunas; carrossel 3D com 5 itens visíveis |
| Notebook (1024 px+) | Layout completo, parallax e todas as animações de rolagem |

Áreas de toque com no mínimo 44 px. Textos com contraste AA sobre o fundo escuro.

## 8. Desempenho e acessibilidade

- Componentes animados são carregados no cliente sob demanda (`dynamic` / IntersectionObserver).
- Vídeos com `preload="none"`, `muted`, `playsInline`, e só tocam quando visíveis.
- `prefers-reduced-motion`: desliga Lenis, parallax, carrossel automático e contadores (mostra os números finais).
- HTML semântico, `alt` em todas as imagens, foco visível, navegação por teclado no carrossel e no FAQ.
- SEO: título, descrição, Open Graph com imagem, dados estruturados `ComputerStore` (sem endereço), `sitemap.xml` e `robots.txt`.

## 9. Tratamento de erros

- Falha ao carregar um vídeo: mostra o poster.
- WhatsApp: link `https://wa.me/55<número>?text=<mensagem>`, que funciona no celular (app) e no computador (WhatsApp Web).
- JavaScript desativado: todo o conteúdo e todos os links continuam visíveis (as animações são só melhoria).

## 10. Verificação

1. `npm run build` gera o export estático sem erros nem avisos de tipo.
2. Ferramenta `check` do 21st.dev em todos os componentes e seções; corrigir o que se aplica.
3. Navegador embutido a 375 px, 768 px e 1366 px: rolar a página inteira e conferir quebras, sobreposições e animações.
4. Lighthouse mobile com as metas da seção 1.
5. Clicar em cada botão de WhatsApp e conferir o número e a mensagem.

## 11. Fora do escopo

- Loja virtual com carrinho ou pagamento online (a venda continua no WhatsApp).
- Painel para a Guirro editar o conteúdo sozinha.
- Hospedagem e domínio (o site sai pronto para publicar; a escolha fica com a Guirro).

## 12. A confirmar com a Guirro antes de publicar

- **Preços:** o site sai sem preços, porque os posts não trazem valores. Se a Guirro quiser exibir, basta preencher `content.ts`.
- Uso da nota da Shopee (4,6 com cerca de 1,9 mil avaliações) como prova social.
- Horário de atendimento.
- Revisão dos textos sobre garantia, entrega e parcelamento, que são compromissos comerciais.
