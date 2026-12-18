// Converte as mídias baixadas do Instagram (../guirro-midia/raw) para versões
// leves em public/media. Uso: npm run media
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const RAW = resolve(root, "../guirro-midia/raw");
const OUT = join(root, "public/media");
const OFFERS = join(OUT, "ofertas");

// Trechos de vídeo reais (sem flyers) usados nas ofertas e na galeria.
// As fotos do material enviado pela Guirro saem de scripts/process-client-media.mjs.
const clips = [
  { name: "natal-completo", start: 6 },
  { name: "hp-a10", start: 4 },
];

const kb = (f) => Math.round(statSync(f).size / 1024);

function ffmpeg(args) {
  execFileSync(ffmpegPath, ["-v", "error", "-y", ...args], { stdio: "inherit" });
}

async function webp(input, output, width, opts = {}) {
  let img = sharp(input);
  if (opts.extract) img = img.extract(opts.extract);
  await img.resize({ width, withoutEnlargement: true }).webp({ quality: opts.quality ?? 78 }).toFile(output);
  console.log(`  ${output.replace(root, ".")} ${kb(output)} KB`);
}

function clip(input, output, { start = 0, duration = 12, width = 720, crf = 28 } = {}) {
  ffmpeg([
    "-ss", String(start), "-t", String(duration), "-i", input,
    "-an", "-vf", `scale=${width}:-2,fps=30`,
    "-c:v", "libx264", "-profile:v", "high", "-pix_fmt", "yuv420p",
    "-crf", String(crf), "-preset", "slow", "-movflags", "+faststart",
    output,
  ]);
  console.log(`  ${output.replace(root, ".")} ${kb(output)} KB`);
}

async function poster(video, output, width) {
  const tmp = output.replace(/\.webp$/, ".tmp.png");
  ffmpeg(["-i", video, "-frames:v", "1", tmp]);
  await webp(tmp, output, width);
  (await import("node:fs")).rmSync(tmp);
}

async function main() {
  if (!existsSync(RAW)) throw new Error(`Pasta de mídias não encontrada: ${RAW}`);
  mkdirSync(OFFERS, { recursive: true });

  console.log("Trechos de vídeo");
  for (const { name, start } of clips) {
    const mp4 = join(OFFERS, `${name}.mp4`);
    clip(join(RAW, `${name}.mp4`), mp4, { start, duration: 12, width: 720 });
    await poster(mp4, join(OFFERS, `${name}-poster.webp`), 720);
  }

  console.log("Entrega no mesmo dia");
  await webp(join(RAW, "entrega-mesmo-dia.jpg"), join(OUT, "entrega-mesmo-dia.webp"), 1104, { quality: 82 });

  console.log("Vídeo em destaque (horizontal, PC gamer rodando)");
  const destaque = join(OUT, "destaque.mp4");
  clip(join(RAW, "natal-gamer.mp4"), destaque, { start: 26, duration: 14, width: 1280, crf: 27 });
  await poster(destaque, join(OUT, "destaque-poster.webp"), 1280);

  console.log("Imagem de compartilhamento (Open Graph)");
  const ogTmp = join(OUT, "og.tmp.png");
  ffmpeg(["-ss", "30", "-i", join(RAW, "natal-gamer.mp4"), "-frames:v", "1", ogTmp]);
  await sharp(ogTmp).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82 }).toFile(join(OUT, "og.jpg"));
  (await import("node:fs")).rmSync(ogTmp);
  console.log(`  ./public/media/og.jpg ${kb(join(OUT, "og.jpg"))} KB`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
