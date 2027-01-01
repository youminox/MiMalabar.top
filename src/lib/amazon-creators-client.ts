"use client";

import { AMAZON_TAG_ES, AMAZON_TAG_US, type AmazonRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_ASINS_PER_CALL = 10;
const MAX_QUERIES_PER_CALL = 6;

export interface AmazonLiveProduct {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResult {
  ok: boolean;
  live: boolean;
  country: AmazonRegion;
  partner_tag: string;
  reason?: string;
  items: Record<string, AmazonLiveProduct>;
  searches: Record<string, AmazonLiveProduct[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveProduct | null>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveProduct[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inflightRequests = new Map<string, Promise<AmazonBundleResult>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const hit = map.get(key);
  if (!hit) return undefined;
  if (hit.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return hit.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export interface FetchAmazonBundleParams {
  asins?: Array<string | undefined | null>;
  searchQueries?: Array<string | undefined | null>;
  variationAsin?: string | null;
  country?: AmazonRegion;
  signal?: AbortSignal;
}

async function runSingleBundleRequest(params: {
  asins: string[];
  searchQueries: string[];
  variationAsin?: string;
  signal?: AbortSignal;
}): Promise<AmazonBundleResult> {
  const dedupeKey = JSON.stringify({
    asins: [...params.asins].sort(),
    q: [...params.searchQueries].sort(),
    v: params.variationAsin || "",
  });

  const existing = inflightRequests.get(dedupeKey);
  if (existing) return existing;

  const reqPromise = (async (): Promise<AmazonBundleResult> => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          asins: params.asins,
          search_queries: params.searchQueries,
          variation_asin: params.variationAsin || undefined,
        }),
        signal: params.signal,
      });

      if (!res.ok) {
        return {
          ok: false,
          live: false,
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          reason: `http_${res.status}`,
          items: {},
          searches: {},
          dimensions: [],
          variations: [],
        };
      }

      const data = await res.json();
      const items: Record<string, AmazonLiveProduct> =
        data?.items && typeof data.items === "object" ? data.items : {};
      const searches: Record<string, AmazonLiveProduct[]> =
        data?.searches && typeof data.searches === "object" ? data.searches : {};
      const dimensions: string[] = Array.isArray(data?.dimensions) ? data.dimensions : [];
      const variations: AmazonLiveVariation[] = Array.isArray(data?.variations)
        ? data.variations
        : [];

      // Populate memory caches
      for (const asin of params.asins) {
        setCached(itemCache, asin, items[asin] || null);
      }
      for (const q of params.searchQueries) {
        const list = Array.isArray(searches[q]) ? searches[q] : [];
        setCached(searchCache, q.toLowerCase(), list);
        for (const item of list) {
          if (item?.asin) setCached(itemCache, item.asin.toUpperCase(), item);
        }
      }
      if (params.variationAsin) {
        setCached(variationCache, params.variationAsin, { dimensions, variations });
      }

      return {
        ok: Boolean(data?.ok),
        live: Boolean(data?.live),
        country: "ES",
        partner_tag: data?.partner_tag || AMAZON_TAG_ES,
        reason: data?.reason,
        items,
        searches,
        dimensions,
        variations,
      };
    } catch {
      return {
        ok: false,
        live: false,
        country: "ES",
        partner_tag: AMAZON_TAG_ES,
        reason: "network_error",
        items: {},
        searches: {},
        dimensions: [],
        variations: [],
      };
    } finally {
      inflightRequests.delete(dedupeKey);
    }
  })();

  inflightRequests.set(dedupeKey, reqPromise);
  return reqPromise;
}

export async function fetchAmazonBundle({
  asins = [],
  searchQueries = [],
  variationAsin,
  country = "ES",
  signal,
}: FetchAmazonBundleParams): Promise<AmazonBundleResult> {
  // Strict Hybrid Mode: Creators API live data is ES-only
  if (country !== "ES") {
    return {
      ok: true,
      live: false,
      country: "US",
      partner_tag: AMAZON_TAG_US,
      items: {},
      searches: {},
      dimensions: [],
      variations: [],
    };
  }

  const cleanAsins = Array.from(
    new Set(
      asins
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set(
      searchQueries
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );
  const cleanVarAsin =
    variationAsin && ASIN_RE.test(variationAsin.trim().toUpperCase())
      ? variationAsin.trim().toUpperCase()
      : undefined;

  const mergedItems: Record<string, AmazonLiveProduct> = {};
  const mergedSearches: Record<string, AmazonLiveProduct[]> = {};
  let mergedDimensions: string[] = [];
  let mergedVariations: AmazonLiveVariation[] = [];

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const cached = getCached(itemCache, asin);
    if (cached !== undefined) {
      if (cached) mergedItems[asin] = cached;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = getCached(searchCache, q.toLowerCase());
    if (cached !== undefined) {
      mergedSearches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let needVarAsin = cleanVarAsin;
  if (cleanVarAsin) {
    const cachedVar = getCached(variationCache, cleanVarAsin);
    if (cachedVar !== undefined) {
      mergedDimensions = cachedVar.dimensions;
      mergedVariations = cachedVar.variations;
      needVarAsin = undefined;
    }
  }

  if (missingAsins.length > 0 || missingQueries.length > 0 || needVarAsin) {
    const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_CALL);
    const queryChunks = chunkArray(missingQueries, MAX_QUERIES_PER_CALL);
    const totalCalls = Math.max(asinChunks.length, queryChunks.length, needVarAsin ? 1 : 0);

    const promises: Promise<AmazonBundleResult>[] = [];
    for (let i = 0; i < totalCalls; i++) {
      promises.push(
        runSingleBundleRequest({
          asins: asinChunks[i] || [],
          searchQueries: queryChunks[i] || [],
          variationAsin: i === 0 ? needVarAsin : undefined,
          signal,
        })
      );
    }

    const responses = await Promise.all(promises);
    for (const r of responses) {
      Object.assign(mergedItems, r.items);
      Object.assign(mergedSearches, r.searches);
      if (r.variations.length > 0) {
        mergedVariations = r.variations;
        mergedDimensions = r.dimensions;
      }
    }
  }

  const hasLive =
    Object.keys(mergedItems).length > 0 ||
    Object.values(mergedSearches).some((arr) => arr.length > 0) ||
    mergedVariations.length > 0;

  return {
    ok: true,
    live: hasLive,
    country: "ES",
    partner_tag: AMAZON_TAG_ES,
    items: mergedItems,
    searches: mergedSearches,
    dimensions: mergedDimensions,
    variations: mergedVariations,
  };
}

export async function fetchAmazonSearchAlternatives(
  keywords: string,
  limit = 4
): Promise<AmazonLiveProduct[]> {
  const clean = keywords.trim();
  if (!clean) return [];
  const cached = getCached(searchCache, clean.toLowerCase());
  if (cached !== undefined) return cached.slice(0, limit);

  try {
    const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "search",
        country: "ES",
        partner_tag: AMAZON_TAG_ES,
        keywords: clean,
        limit: Math.min(Math.max(limit, 1), 6),
      }),
    });
    if (!res.ok) return [];
    const data = await res.json();
    const results: AmazonLiveProduct[] = Array.isArray(data?.results) ? data.results : [];
    setCached(searchCache, clean.toLowerCase(), results);
    return results.slice(0, limit);
  } catch {
    return [];
  }
}

export async function fetchAmazonVariations(
  asin: string
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }> {
  const clean = asin.trim().toUpperCase();
  if (!ASIN_RE.test(clean)) return { dimensions: [], variations: [] };
  const cached = getCached(variationCache, clean);
  if (cached !== undefined) return cached;

  try {
    const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "variations",
        country: "ES",
        partner_tag: AMAZON_TAG_ES,
        asin: clean,
      }),
    });
    if (!res.ok) return { dimensions: [], variations: [] };
    const data = await res.json();
    const out = {
      dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
      variations: Array.isArray(data?.variations) ? data.variations : [],
    };
    setCached(variationCache, clean, out);
    return out;
  } catch {
    return { dimensions: [], variations: [] };
  }
}

export function resolveLiveProductMatch(
  product: { asinES?: string; queryES: string },
  bundle: AmazonBundleResult | null
): { primary: AmazonLiveProduct | null; searchHits: AmazonLiveProduct[] } {
  if (!bundle || !bundle.live || bundle.country !== "ES") {
    return { primary: null, searchHits: [] };
  }
  const asin = product.asinES?.trim().toUpperCase();
  const byAsin = asin ? bundle.items[asin] || null : null;
  const searchHits = bundle.searches[product.queryES] || [];
  const primary = byAsin || searchHits[0] || null;
  return { primary, searchHits };
}

export function formatAmazonFetchedAt(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  } catch {
    return null;
  }
}
