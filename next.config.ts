import type { NextConfig } from "next";

// Export estático: o site sai como HTML/CSS/JS em `out/` e roda em qualquer hospedagem.
// Cache Components e Partial Prefetching não são suportados com `output: "export"`.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
