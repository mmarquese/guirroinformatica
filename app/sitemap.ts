import type { MetadataRoute } from "next";
import { deliveryApps } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        absoluteUrl("/media/og.jpg"),
        absoluteUrl("/media/fotos/gamer-wide-1600.webp"),
        absoluteUrl("/media/fotos/hp-i5-roblox-1080.webp"),
        absoluteUrl("/media/fotos/dell-i5-1080.webp"),
      ],
    },
    {
      url: absoluteUrl(deliveryApps.path),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [absoluteUrl("/media/og-delivery.jpg"), absoluteUrl("/media/fotos/hp-a8-windows-800.webp")],
    },
  ];
}
