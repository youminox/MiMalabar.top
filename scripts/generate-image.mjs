#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiMalabar.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `mimalabar-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs unique specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mimalabar-images";
const TOKEN = process.env.MIMALABAR_IMG_TOKEN || "mimalabar-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm low-angle editorial framing showing stitched leather beanbags arranged dynamically on a weathered oak studio bench",
  "50mm eye-level three-quarter perspective overlooking a sunlit European park lawn with juggling props in sharp focus",
  "85mm shallow depth-of-field close-up highlighting translucent polycarbonate diabolo cups and anodized triple-bearing hub",
  "45-degree elevated craftsman workshop view displaying balanced wrapped-handle juggling clubs side by side",
  "wide horizontal golden-hour terrace framing with bright polypropylene juggling rings leaning against warm stone",
  "clean side-profile studio-natural shot emphasizing flexible spinning plates balanced on tapered wooden dowels",
  "twilight dusk editorial shot capturing luminous glowing RGB LED juggling balls resting on dark slate",
  "overhead 60-degree flat-lay on warm linen table featuring silicone-coated flower sticks, handsticks, and leather tassels",
  "dynamic three-quarter front angle capturing Japanese beechwood kendamas with matte painted tamas on warm cedar wood",
  "crisp morning lifestyle framing of a circus unicycle and wooden rola bola balance board on a bright gym parquet floor",
];

const LIGHTINGS = [
  "crisp early morning Mediterranean sunlight casting soft natural directional shadows",
  "warm late-afternoon golden-hour sunbeams highlighting leather grain and polished wood",
  "bright diffused overcast park daylight giving true-to-life matte and translucent colors",
  "soft natural north-facing skylight inside a sunlit modern circus rehearsal loft",
  "clean studio window backlight revealing translucent elastomer and acrylic optical clarity",
  "blue-hour ambient twilight letting subtle RGB LED light glow cleanly without harsh darkness",
  "warm afternoon indoor gymnasium daylight grazing maple parquet and cotton canvas bags",
];

const SETTINGS = [
  "sunlit urban botanical park wooden bench with soft green foliage bokeh in the background",
  "minimalist oak circus workshop workbench with neat canvas prop bags softly blurred behind",
  "bright contemporary rehearsal studio with warm maple wood flooring and linen curtains",
  "Mediterranean stone plaza steps at sunrise with warm sandstone tones",
  "open grassy meadow edge with slackline anchors and trees in soft focus",
  "clean dark slate tabletop in an artisan juggling studio with natural side window light",
  "rustic weathered pine table on an outdoor garden patio under clear morning light",
  "bright school gymnasium hardwood floor with soft daylight streaming through high windows",
  "warm terracotta courtyard bench surrounded by subtle potted olive leaves",
  "modern Scandinavian creator desk with warm beige walls and soft shadows",
];

const PALETTES = [
  "crimson stitched leather, warm cream linen, cobalt blue accent, natural oak wood",
  "translucent turquoise and cobalt polycarbonate, brushed aluminum, pale sandstone",
  "classic white PVC club bodies, deep crimson foil bands, matte black EVA knobs, warm honey wood",
  "bright cobalt, ochre yellow, and crimson polypropylene rings against warm stone",
  "glowing neon cyan, magenta, and warm amber LED spheres over cool charcoal slate",
  "natural Japanese beechwood, terracotta red tama paint, unbleached cotton string",
  "matte black steel unicycle fork, cream indoor tire, natural birch rola bola deck",
  "translucent jewel-toned silk-nylon juggling scarves in emerald, saffron, crimson, and cobalt",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

async function generateOne(item, idx, usedList) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const sz = fs.statSync(outPath).size;
    if (sz > 0 && sz < MAX_BYTES) {
      console.log(`[SKIP] ${item.slug}.webp already exists (${(sz / 1024).toFixed(1)} KB)`);
      return;
    }
  }

  const existingCount = countExistingImages();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`
    );
  }

  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`REFUSED: ${item.slug} is not transactional with requiresImage=true.`);
  }

  const angle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(idx * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(idx * 7 + 2) % SETTINGS.length];
  const palette = PALETTES[(idx * 5 + 3) % PALETTES.length];

  const prompt = `${item.uniqueVisualBrief}. Camera angle: ${angle}. Setting: ${setting}. Lighting: ${lighting}. Color palette: ${palette}. Photorealistic DSLR editorial photography, zero text, zero logos, zero watermarks.`;

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mimalabar-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`API error for ${item.slug}: ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const meta = await compressUnderLimit(rawBuf, outPath);
  if (meta.bytes >= MAX_BYTES) {
    throw new Error(`Compressed image ${item.slug}.webp still >= 100 KB (${meta.bytes} B)`);
  }

  const record = {
    slug: item.slug,
    subject: item.uniqueVisualBrief,
    cameraAngle: angle,
    setting,
    lighting,
    palette,
    model: "gpt-image-2.5-flare",
    quality: "low",
    width: meta.width,
    height: meta.height,
    bytes: meta.bytes,
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedList.findIndex((x) => x.slug === item.slug);
  if (existingIdx >= 0) usedList[existingIdx] = record;
  else usedList.push(record);
  saveUsedPrompts(usedList);

  console.log(
    `[OK] ${item.slug}.webp saved (${(meta.bytes / 1024).toFixed(1)} KB, ${meta.width}x${meta.height}, q=${meta.quality})`
  );
}

async function main() {
  const args = process.argv.slice(2);
  const allRequired = args.includes("--all-required");
  const slugIdx = args.indexOf("--slug");
  const targetSlug = slugIdx >= 0 ? args[slugIdx + 1] : null;

  if (!allRequired && !targetSlug) {
    console.error("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
    process.exit(1);
  }

  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const requiredItems = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
  if (requiredItems.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan has ${requiredItems.length} requiresImage items (> ${MAX_TOTAL_IMAGES})`);
  }

  const usedList = loadUsedPrompts();

  if (targetSlug) {
    const idx = requiredItems.findIndex((p) => p.slug === targetSlug);
    if (idx < 0) {
      throw new Error(`Slug "${targetSlug}" not found among requiresImage=true transactional items.`);
    }
    await generateOne(requiredItems[idx], idx, usedList);
    return;
  }

  for (let i = 0; i < requiredItems.length; i++) {
    await generateOne(requiredItems[i], i, usedList);
  }

  console.log(`DONE: ${countExistingImages()}/${MAX_TOTAL_IMAGES} WebP images ready (< 100 KB).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
