#!/usr/bin/env node
/**
 * Rebuilds lightweight client-safe DTO index data/article-index.json from src/content/articles/*.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const OUT_FILE = path.join(ROOT, "data", "article-index.json");

function extractWordCount(a) {
  const parts = [];
  if (a.title) parts.push(a.title);
  if (a.directAnswer) parts.push(a.directAnswer);
  if (a.comparisonTable) {
    parts.push(...(a.comparisonTable.headers || []));
    for (const r of a.comparisonTable.rows || []) parts.push(...r);
  }
  for (const p of a.products || []) {
    parts.push(p.name, p.bestFor, p.analysis, ...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || []));
  }
  for (const s of a.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) parts.push(s.callout.label, s.callout.text);
    if (s.table) {
      parts.push(...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  if (a.buyersGuide) parts.push(a.buyersGuide.heading, ...(a.buyersGuide.paragraphs || []));
  for (const f of a.faqs || []) parts.push(f.question, f.answer);
  const clean = parts.filter(Boolean).join(" ").replace(/<\/?[a-zA-Z][^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return clean ? clean.split(" ").length : 0;
}

fs.mkdirSync(ARTICLES_DIR, { recursive: true });
const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort();
const index = [];

for (const file of files) {
  const fp = path.join(ARTICLES_DIR, file);
  const art = JSON.parse(fs.readFileSync(fp, "utf8"));
  const wc = extractWordCount(art);
  const readTime = `${Math.max(4, Math.ceil(wc / 210))} min de lectura`;
  if (art.wordCount !== wc || art.readTime !== readTime) {
    art.wordCount = wc;
    art.readTime = readTime;
    fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
  }
  index.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.transactionalSubtype ?? null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: wc,
    requiresImage: Boolean(art.requiresImage),
    image: art.image ?? null,
    imageWidth: art.imageWidth ?? null,
    imageHeight: art.imageHeight ?? null,
    imageAlt: art.imageAlt ?? null,
    readTime,
    seoStatus: art.seoStatus,
    releaseAt: art.releaseAt,
    publishedAt: art.publishedAt || art.releaseAt,
    updatedAt: art.updatedAt || art.releaseAt,
  });
}

fs.writeFileSync(OUT_FILE, JSON.stringify(index, null, 2) + "\n", "utf8");
console.log(`Rebuilt data/article-index.json with ${index.length} articles.`);
