import type { MetadataRoute } from "next";
import { site } from "@/lib/content";
import { seo } from "@/lib/seo";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Guirro",
    description: seo.home.description,
    start_url: "/",
    display: "standalone",
    background_color: "#050b1a",
    theme_color: "#050b1a",
    lang: "pt-BR",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/media/logo-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
