import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import * as content from "./content";

const publicDir = join(__dirname, "..", "public");
const assetExists = (src: string) => existsSync(join(publicDir, src));

describe("conteúdo do site", () => {
  it("todas as mídias referenciadas existem em public/", () => {
    const refs = [
      ...content.products.map((p) => p.image),
      ...content.offers.flatMap((o) => [o.photo, o.photoSm, o.video, o.poster]),
      ...content.gallery.flatMap((g) => [g.image, g.imageSm, g.video, g.poster]),
      content.media.hero,
      content.media.delivery,
      content.media.feature,
      content.media.featurePoster,
    ].filter((s): s is string => Boolean(s));

    const missing = refs.filter((s) => !assetExists(s));
    expect(missing).toEqual([]);
  });

  it("toda imagem tem texto alternativo", () => {
    for (const o of [...content.offers, ...content.gallery]) expect(o.alt.trim().length).toBeGreaterThan(10);
    for (const p of content.products) {
      if (p.image) expect(p.alt?.trim().length ?? 0).toBeGreaterThan(10);
    }
  });

  it("não publica preços", () => {
    expect(JSON.stringify(content)).not.toMatch(/R\$/);
  });

  it("ids são únicos em cada lista", () => {
    for (const list of [content.products, content.offers, content.gallery, content.steps, content.stats, content.segments.items]) {
      const ids = list.map((i) => i.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("toda oferta tem especificações e o que acompanha", () => {
    for (const o of content.offers) {
      expect(o.specs.length).toBeGreaterThanOrEqual(3);
      expect(o.includes.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("tem pelo menos 6 dúvidas frequentes", () => {
    expect(content.faqs.length).toBeGreaterThanOrEqual(6);
  });
});
