import type { MetadataRoute } from "next";
import { site } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

// Versão de revisão (sem domínio final): bloqueia os robôs.
// Com NEXT_PUBLIC_SITE_URL definido: libera tudo e aponta o sitemap.
export default function robots(): MetadataRoute.Robots {
  if (!site.indexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
