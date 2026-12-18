// Trata as fotos e o vídeo enviados pela Guirro em 16/12/2026
// (../guirro-midia/cliente-2026-12-16) para o site. Uso: npm run media:cliente
//
// Tratamento "natural": recorte no produto, leve correção de contraste e saturação
// (a parede azul da loja satura muito nas fotos de celular), nitidez suave e
// desfoque dos nomes de jogadores que aparecem nas telas.
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = resolve(root, "../guirro-midia/cliente-2026-12-16");
const OUT = join(root, "public/media");
const FOTOS = join(OUT, "fotos");
const GALERIA = join(OUT, "galeria");
const VIDEOS = join(OUT, "videos");

const kb = (f) => Math.round(statSync(f).size / 1024);
const log = (f) => console.log(`  ${f.replace(root, ".")} ${kb(f)} KB`);

function ffmpeg(args) {
  execFileSync(ffmpegPath, ["-v", "error", "-y", ...args], { stdio: "inherit" });
}

// Fotos de origem e as áreas da tela com nomes de jogadores (coordenadas da foto original).
const PHOTOS = {
  "hp-a8-roblox": { file: "foto-hp-a8-roblox.jpg", blur: [{ left: 578, top: 862, width: 165, height: 145 }] },
  "hp-a8-windows": { file: "foto-hp-a8-windows.jpg", blur: [{ left: 0, top: 960, width: 135, height: 235 }] },
  "gamer-fortnite": {
    file: "foto-gamer-fortnite.jpg",
    blur: [
      { left: 466, top: 520, width: 250, height: 70 },
      { left: 460, top: 606, width: 150, height: 100 },
    ],
  },
  "hp-i5-roblox": { file: "foto-hp-i5-roblox.jpg", blur: [{ left: 470, top: 700, width: 115, height: 95 }] },
};

/** Foto tratada em alta, em memória, com as áreas sensíveis desfocadas. */
async function treated(input, blurAreas = []) {
  const base = sharp(input).rotate();
  const overlays = await Promise.all(
    blurAreas.map(async (a) => ({
      input: await sharp(input).rotate().extract(a).blur(9).toBuffer(),
      left: a.left,
      top: a.top,
    })),
  );
  const composed = await base.composite(overlays).toBuffer();
  return sharp(composed)
    .modulate({ brightness: 1.03, saturation: 0.9 })
    .linear(1.05, -6)
    .sharpen({ sigma: 0.7 })
    .toBuffer();
}

async function save(buffer, crop, output, width) {
  let img = sharp(buffer);
  if (crop) img = img.extract(crop);
  await img.resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(output);
  log(output);
}

async function main() {
  for (const dir of [FOTOS, GALERIA, VIDEOS]) mkdirSync(dir, { recursive: true });

  const buf = {};
  for (const [name, p] of Object.entries(PHOTOS)) buf[name] = await treated(join(SRC, p.file), p.blur);

  // Frame do vídeo do Dell (só mãos em cena, sem rosto).
  const video = join(SRC, "video-2026-12-16.mp4");
  const frame = join(VIDEOS, "dell-frame.tmp.png");
  ffmpeg(["-ss", "23", "-i", video, "-frames:v", "1", frame]);
  buf["dell-i5"] = await treated(frame);
  rmSync(frame);

  console.log("Fotos 4:5 (vitrine de ofertas)");
  const crops45 = {
    "gamer-fortnite": { left: 1060, top: 0, width: 900, height: 1125 },
    "hp-i5-roblox": { left: 0, top: 400, width: 900, height: 1125 },
    "hp-a8-roblox": { left: 62, top: 690, width: 1000, height: 1250 },
    "dell-i5": { left: 0, top: 210, width: 576, height: 720 },
  };
  for (const [name, crop] of Object.entries(crops45)) {
    await save(buf[name], crop, join(FOTOS, `${name}-640.webp`), 640);
    await save(buf[name], crop, join(FOTOS, `${name}-1080.webp`), 1080);
  }

  console.log("Fotos 16:9 e retrato (produtos e hero)");
  await save(buf["gamer-fortnite"], null, join(FOTOS, "gamer-wide-1600.webp"), 1600);
  await save(buf["hp-a8-windows"], { left: 0, top: 594, width: 1125, height: 1406 }, join(FOTOS, "hp-a8-windows-800.webp"), 800);
  await save(buf["gamer-fortnite"], { left: 1268, top: 0, width: 730, height: 992 }, join(OUT, "hero-pc.webp"), 900);

  console.log("Gabinete recortado, fundo transparente (hero)");
  // Contorno do gabinete medido na foto original, já no sistema do recorte abaixo.
  const heroCrop = { left: 1268, top: 0, width: 730, height: 970 };
  const outline = [
    [32, 74], [722, 14], [722, 60], [704, 300], [692, 700], [676, 760], [672, 945], [627, 957],
    [492, 930], [300, 866], [135, 844], [40, 840], [16, 832], [18, 600], [24, 300],
  ];
  const maskSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${heroCrop.width}" height="${heroCrop.height}"><polygon points="${outline.map((p) => p.join(",")).join(" ")}" fill="#fff"/></svg>`;
  const mask = await sharp(Buffer.from(maskSvg)).blur(1.2).extractChannel(0).toBuffer();
  const caseRgb = await sharp(buf["gamer-fortnite"]).extract(heroCrop).removeAlpha().sharpen({ sigma: 0.8 }).toBuffer();
  const cutout = join(OUT, "hero-pc-cutout.webp");
  await sharp(caseRgb).joinChannel(mask).webp({ quality: 84, alphaQuality: 90 }).toFile(cutout);
  log(cutout);

  console.log("Galeria 9:16");
  const crops916 = {
    "gamer-fortnite": { left: 1300, top: 0, width: 633, height: 1125 },
    "hp-a8-roblox": null,
    "hp-a8-windows": null,
    "hp-i5-roblox": null,
    "dell-i5": null,
  };
  for (const [name, crop] of Object.entries(crops916)) {
    await save(buf[name], crop, join(GALERIA, `${name}-640.webp`), 640);
    await save(buf[name], crop, join(GALERIA, `${name}-1080.webp`), 1080);
  }

  console.log("Vídeo do Dell (trecho sem rosto)");
  const dell = join(VIDEOS, "dell-i5.mp4");
  ffmpeg([
    "-ss", "20.6", "-t", "5.2", "-i", video,
    "-an", "-vf", "scale=720:-2,fps=30,eq=saturation=0.92:contrast=1.04",
    "-c:v", "libx264", "-profile:v", "high", "-pix_fmt", "yuv420p",
    "-crf", "27", "-preset", "slow", "-movflags", "+faststart",
    dell,
  ]);
  log(dell);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
