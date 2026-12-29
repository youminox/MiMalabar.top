#!/usr/bin/env node
/**
 * ISR Vault Management CLI for MiMalabar.top
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");

const cmd = process.argv[2] || "status";
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const todayIso = new Date().toISOString().slice(0, 10);

if (cmd === "status") {
  const active = plan.filter((p) => p.seoStatus === "indexed" || p.releaseAt <= todayIso);
  const vault = plan.filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso);

  const byMonth = new Map();
  for (const item of plan) {
    const ym = (item.releaseAt || "2026-12-29").slice(0, 7);
    byMonth.set(ym, (byMonth.get(ym) || 0) + 1);
  }

  console.log("=== MiMalabar.top ISR VAULT STATUS ===");
  console.log(`Today: ${todayIso}`);
  console.log(`Total planned: ${plan.length}`);
  console.log(`Active / Indexed now: ${active.length} (${((active.length / plan.length) * 100).toFixed(1)}%)`);
  console.log(`Scheduled in Vault: ${vault.length} (${((vault.length / plan.length) * 100).toFixed(1)}%)`);
  console.log("\nMonthly release calendar:");
  for (const [ym, cnt] of Array.from(byMonth.entries()).sort()) {
    console.log(`  ${ym}: ${cnt} articles`);
  }
  process.exit(0);
}

if (cmd === "release") {
  const idx = process.argv.indexOf("--count");
  const count = idx >= 0 ? Math.max(1, Number(process.argv[idx + 1]) || 0) : 0;
  if (!count) {
    console.error("Usage: node scripts/manage_vault.mjs release --count N");
    process.exit(1);
  }

  const candidates = plan
    .filter((p) => p.seoStatus === "vault")
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of candidates) {
    item.seoStatus = "indexed";
    item.releaseAt = todayIso;
    const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(fp)) {
      const art = JSON.parse(fs.readFileSync(fp, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  const compact = "[\n" + plan.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n";
  fs.writeFileSync(PLAN_PATH, compact, "utf8");

  if (fs.existsSync(INDEX_PATH)) {
    const idxArr = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));
    const promoted = new Set(candidates.map((c) => c.slug));
    for (const row of idxArr) {
      if (promoted.has(row.slug)) {
        row.seoStatus = "indexed";
        row.releaseAt = todayIso;
        row.publishedAt = todayIso;
        row.updatedAt = todayIso;
      }
    }
    fs.writeFileSync(INDEX_PATH, JSON.stringify(idxArr, null, 2) + "\n", "utf8");
  }

  console.log(`Released ${candidates.length} vault articles to indexed (${todayIso}).`);
  process.exit(0);
}

console.error(`Unknown command: ${cmd}. Use "status" or "release --count N".`);
process.exit(1);
