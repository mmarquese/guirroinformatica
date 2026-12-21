# SEO do site Guirro Informática

Atualizado em 21/12/2026. Este guia explica o que já está pronto no site e o que precisa ser feito fora dele para a Guirro aparecer no Google, no Google Maps e nas respostas com IA do Google (AI Overviews e AI Mode).

## Resumo

- O site já está preparado tecnicamente. Ele só começa a aparecer no Google quando o domínio final for configurado (passo 1).
- O fator que mais pesa na busca local ("loja de informática perto de mim", "loja de informática Zona Leste") é o **Perfil da Empresa no Google** (Google Meu Negócio), e não o site. O site reforça o perfil.
- Segundo o Google, a IA da Pesquisa usa os mesmos sistemas de ranking da busca comum. Não existe um arquivo especial para IA: basta a página estar indexada e com conteúdo útil e único. Por isso o site **não** usa `llms.txt`, que o Google declarou não utilizar.

## O que já está pronto no site

| Item | Onde |
| --- | --- |
| `robots.txt` automático: bloqueia os robôs na versão de revisão e libera tudo, com o sitemap, quando há domínio final | `app/robots.ts` |
| `sitemap.xml` com a home, a página de delivery e as fotos principais | `app/sitemap.ts` |
| Título e descrição próprios por página, com palavras de busca locais (Zona Leste, Vila Matilde, delivery, iFood, 99Food, Keeta) | `lib/seo.ts` |
| URL canônica em cada página, para evitar conteúdo duplicado | `app/layout.tsx`, `app/delivery/page.tsx` |
| Imagem de compartilhamento (WhatsApp, Facebook, LinkedIn) da home e da página de delivery | `public/media/og.jpg`, `og-delivery.jpg` |
| Dados estruturados (schema.org) da loja: tipo `ComputerStore`, endereço, telefone, mapa, área atendida, marcas, serviços, Instagram e logo | `lib/seo.ts` |
| Dados estruturados das perguntas frequentes (home e delivery), da trilha de navegação e do serviço de delivery | `lib/seo.ts` |
| Liberação de trechos e de imagem grande para o Google (`max-snippet`, `max-image-preview`), que são condições para aparecer nas respostas com IA | `app/layout.tsx` |
| Um título principal (H1) por página, descrição em todas as fotos e idioma `pt-BR` | componentes |
| Site estático (HTML pronto), rápido e responsivo, com a imagem principal carregada primeiro | `next.config.ts` |
| Manifest e ícones (aba do navegador, atalho no celular) | `app/manifest.ts` |
| Campo para o código de verificação do Google Search Console | variável `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` |

## Passo a passo para colocar no ar com SEO

### 1. Domínio final (obrigatório)

1. Registre o domínio (exemplo: `guirroinformatica.com.br`, no Registro.br).
2. Na Vercel: **Settings → Domains**, adicione o domínio e siga as instruções de DNS.
3. Na Vercel: **Settings → Environment Variables**, cadastre `NEXT_PUBLIC_SITE_URL=https://www.seudominio.com.br` e faça um novo deploy.
4. Confira `https://www.seudominio.com.br/robots.txt`: ele deve mostrar `Allow: /` e a linha `Sitemap:`.

Enquanto essa variável não existir, o site fica fora do Google de propósito (versão de revisão).

### 2. Google Search Console

1. Acesse search.google.com/search-console e adicione a propriedade do domínio.
2. Verifique a posse por DNS ou, se preferir a tag HTML, copie só o código e cadastre na Vercel como `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.
3. Envie o sitemap: `https://www.seudominio.com.br/sitemap.xml`.
4. Use **Inspeção de URL → Solicitar indexação** na home e em `/delivery`.
5. Acompanhe os relatórios de Desempenho, Indexação e Dados estruturados. Também dá para testar os dados estruturados no Teste de pesquisa aprimorada do Google.

Repita o envio no Bing Webmaster Tools (ele importa do Search Console). O Bing alimenta outros assistentes de IA.

### 3. Perfil da Empresa no Google (o mais importante para busca local)

1. Crie ou reivindique o perfil em business.google.com e conclua a verificação.
2. **Categoria principal:** "Loja de informática". Categorias secundárias sugeridas: "Serviço de reparo de computadores" e "Loja de produtos eletrônicos".
3. **Nome, endereço e telefone** devem ser exatamente iguais aos do site, com a mesma grafia.
4. Site: o domínio final. Telefone: o WhatsApp `(11) 99970-7684`.
5. Preencha o **horário de funcionamento** de todos os dias, inclusive feriados.
6. Na descrição, use as palavras que o cliente procura: computadores Dell, HP e Lenovo, PC gamer, notebooks, máquinas corporativas, computador para delivery (iFood, 99Food, Keeta e PDV), manutenção, formatação, upgrade, entrega no mesmo dia na Grande SP e garantia de 1 ano.
7. Cadastre os produtos e serviços no perfil.
8. Poste fotos reais com frequência: fachada, bancada e máquinas prontas.
9. **Avaliações:** peça avaliação a todo cliente satisfeito (dá para enviar o link do perfil pelo WhatsApp depois da entrega) e responda todas, inclusive as negativas.
10. Publique novidades e ofertas no perfil pelo menos uma vez por semana.

### 4. Presença fora do site

- Coloque o link do site na bio do Instagram, no perfil comercial do WhatsApp e na loja da Shopee.
- Use os mesmos dados (nome, endereço e telefone) em todos os cadastros: Facebook, Apple Maps (Apple Business Connect), Bing Places e guias locais.
- Toda vez que um cliente marcar a loja ou mencionar a Guirro, isso reforça a marca para o Google e para a IA.

### 5. Conteúdo que ajuda a ser encontrado (e citado pela IA)

O Google valoriza conteúdo próprio, baseado em experiência real. Boas ideias:

- Página ou post para cada pergunta frequente dos clientes, como "qual computador para iFood?" ou "PC gamer para Fortnite: qual configuração?".
- Fotos e vídeos reais das máquinas montadas na bancada, com o nome do modelo.
- Atualizar as ofertas da semana no site, com as mesmas máquinas do Instagram.

## Informações que faltam para completar o SEO

- [ ] Domínio final.
- [ ] Horário de funcionamento (entra no site e nos dados estruturados como `openingHoursSpecification`).
- [ ] Coordenadas da loja (latitude e longitude, que aparecem no próprio Perfil da Empresa no Google) para o campo `geo` dos dados estruturados.
- [ ] Logo oficial em alta resolução (PNG ou SVG).
- [ ] Confirmar a nota e as avaliações da Shopee antes de citá-las.

## Referências

- Google Search Central: guia de otimização para recursos de IA generativa da Pesquisa — https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google Search Central Blog: como ter bom desempenho nas experiências de IA da Pesquisa — https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search
- Google Search Central: dados estruturados de empresa local (LocalBusiness) — https://developers.google.com/search/docs/appearance/structured-data/local-business
- Google Search Central: dados estruturados de organização — https://developers.google.com/search/docs/appearance/structured-data/organization
- Whitespark: Local Search Ranking Factors 2026 (pesquisa com especialistas, não é dado oficial do Google) — https://whitespark.ca/local-search-ranking-factors/
- BrightLocal: checklist de SEO local — https://www.brightlocal.com/learn/local-seo-checklist/
- Ahrefs: estudo sobre o uso de llms.txt — https://ahrefs.com/blog/llmstxt-study/
- Documentação do Next.js (robots, sitemap e metadados), em `node_modules/next/dist/docs/app/api-reference/file-conventions/metadata/`
