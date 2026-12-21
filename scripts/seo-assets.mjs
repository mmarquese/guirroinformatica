// Gera as imagens de SEO: logo em PNG (dados estruturados) e imagem de compartilhamento da página de delivery.
// Uso: npm run media:seo
import sharp from "sharp";
import { join } from "node:path";

const PUB = "public";
const MEDIA = join(PUB, "media");

// Logo quadrado 512 px com fundo da marca (o Google recomenda imagem de pelo menos 112 x 112 px).
const icon = await sharp(join(PUB, "icon.svg"), { density: 600 }).resize(360, 360, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: "#050b1a" } })
  .composite([{ input: icon, gravity: "center" }])
  .png()
  .toFile(join(MEDIA, "logo-512.png"));
console.log("  logo-512.png");

// Imagem de compartilhamento 1200 x 630 da página de delivery (foto da HP compacta no balcão).
await sharp(join(MEDIA, "fotos", "hp-a8-windows-800.webp"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .modulate({ brightness: 0.92 })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(join(MEDIA, "og-delivery.jpg"));
console.log("  og-delivery.jpg");
