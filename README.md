# Site Guirro Informática

Site em Next.js (export estático), com Tailwind, Motion, GSAP e Lenis.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # testes de conteúdo e WhatsApp
npm run build    # gera o site estático em out/
```

## Publicar na Vercel

1. Suba este repositório no GitHub.
2. Na Vercel: **Add New → Project**, importe o repositório. O framework (Next.js) é detectado sozinho; não precisa mudar nada.
3. O domínio oficial é `https://www.guirroinformatica.com.br` (definido em `lib/content.ts`). Cada envio para a `main` atualiza o site.
4. Só o site publicado (produção) aparece no Google. As versões de teste da Vercel e o build local saem com `noindex`.
5. Para trocar de domínio sem mexer no código, cadastre `NEXT_PUBLIC_SITE_URL` nas variáveis da Vercel.

## SEO

Veja [docs/seo.md](docs/seo.md): o que já está pronto (robots.txt, sitemap, dados estruturados) e o passo a passo de domínio, Google Search Console e Perfil da Empresa no Google.
Variável opcional: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (código da tag HTML do Search Console).

## Mídias

As fotos e vídeos tratados já estão em `public/media`. Os originais ficam fora do repositório
(`../guirro-midia`); os scripts `npm run media` e `npm run media:cliente` só são necessários para refazer o tratamento.
