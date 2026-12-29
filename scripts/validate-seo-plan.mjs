#!/usr/bin/env node
/**
 * Deep SEO & Anti-Cannibalization Audit for data/seo-plan.json (280 unique entries)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const errors = [];
const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const metas = new Set();

const CLUSTERS = [
  "pelotas-de-malabares",
  "diabolos",
  "clavas-y-mazas",
  "aros-y-platos-chinos",
  "malabares-led-y-flow-arts",
  "flower-sticks-y-kendama",
  "equilibrio-circense",
  "accesorios-y-manipulacion",
];

if (plan.length !== 280) errors.push(`Expected 280 entries, got ${plan.length}`);

const tx = plan.filter((x) => x.type === "transactional");
const info = plan.filter((x) => x.type === "informational");
if (tx.length !== 140) errors.push(`Expected 140 transactional, got ${tx.length}`);
if (info.length !== 140) errors.push(`Expected 140 informational, got ${info.length}`);

const subtypes = {};
for (const x of tx) {
  subtypes[x.transactionalSubtype] = (subtypes[x.transactionalSubtype] || 0) + 1;
  if (!Array.isArray(x.amazonBrandsModels) || x.amazonBrandsModels.length < 1) {
    errors.push(`TX ${x.slug} missing amazonBrandsModels`);
  }
}
const expectedSubtypes = {
  "top-ranking": 16,
  "single-product": 64,
  "product-type": 32,
  brand: 12,
  "vs-comparison": 16,
};
for (const [k, v] of Object.entries(expectedSubtypes)) {
  if ((subtypes[k] || 0) !== v) errors.push(`Subtype ${k}: expected ${v}, got ${subtypes[k] || 0}`);
}

const withImg = plan.filter((x) => x.requiresImage === true);
if (withImg.length !== 20) errors.push(`Expected exactly 20 requiresImage=true, got ${withImg.length}`);
for (const x of withImg) {
  if (x.type !== "transactional") errors.push(`requiresImage=true on non-transactional ${x.slug}`);
  if (x.seoStatus !== "indexed") errors.push(`requiresImage=true not indexed on Day 1: ${x.slug}`);
  if (!x.uniqueVisualBrief || x.uniqueVisualBrief.length < 30) {
    errors.push(`requiresImage=true missing uniqueVisualBrief: ${x.slug}`);
  }
}

const indexed = plan.filter((x) => x.seoStatus === "indexed");
const vault = plan.filter((x) => x.seoStatus === "vault");
if (indexed.length !== 56) errors.push(`Expected 56 indexed Day-1 (20%), got ${indexed.length}`);
if (vault.length !== 224) errors.push(`Expected 224 vault (80%), got ${vault.length}`);

for (const c of CLUSTERS) {
  const cIdx = indexed.filter((x) => x.cluster === c).length;
  if (cIdx !== 7) errors.push(`Cluster ${c} expected 7 Day-1 active articles, got ${cIdx}`);
}

const bySlug = new Map(plan.map((x) => [x.slug, x]));
const dayBuckets = new Map();

for (const x of plan) {
  if (!/^[a-z0-9-]+$/.test(x.slug)) errors.push(`Invalid slug format: ${x.slug}`);
  if (/202[4-9]/.test(x.slug)) errors.push(`Non-evergreen year in slug: ${x.slug}`);
  if (slugs.has(x.slug)) errors.push(`Duplicate slug: ${x.slug}`);
  slugs.add(x.slug);

  const kw = x.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword: ${x.primaryKeyword}`);
  keywords.add(kw);

  const t = x.title.toLowerCase().trim();
  if (titles.has(t)) errors.push(`Duplicate title: ${x.title}`);
  titles.add(t);

  const md = x.metaDescription.toLowerCase().trim();
  if (metas.has(md)) errors.push(`Duplicate metaDescription: ${x.slug}`);
  metas.add(md);

  if (x.seoStatus === "vault") {
    const arr = dayBuckets.get(x.releaseAt) || [];
    arr.push(x);
    dayBuckets.set(x.releaseAt, arr);
  }

  for (const rel of x.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`${x.slug} references missing relatedClusterSlug: ${rel}`);
    } else if (target.releaseAt > x.releaseAt) {
      errors.push(`${x.slug} (${x.releaseAt}) links to future vault ${rel} (${target.releaseAt})`);
    }
  }
}

for (const [day, items] of dayBuckets.entries()) {
  if (items.length > 2) errors.push(`Vault spike on ${day}: ${items.length} articles (> 2)`);
  const cs = new Set(items.map((i) => i.cluster));
  if (cs.size !== items.length) {
    errors.push(`Same-cluster collision on vault release day ${day}`);
  }
}

console.log("=== SEO PLAN AUDIT (MiMalabar.top) ===");
console.log(
  `Total: ${plan.length} | TX: ${tx.length} | INFO: ${info.length} | Images: ${withImg.length}/20 | Day-1 Indexed: ${indexed.length} | Vault: ${vault.length} across ${dayBuckets.size} days`
);
if (errors.length > 0) {
  console.error(`\nPLAN AUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 40)) console.error("  -", e);
  process.exit(1);
}
console.log("SEO PLAN AUDIT PASSED (0 errors, 0% cannibalization).");
