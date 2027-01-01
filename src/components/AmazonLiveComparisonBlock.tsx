"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, REGION_EVENT, type AmazonRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonSearchAlternatives,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  resolveLiveProductMatch,
  type AmazonBundleResult,
  type AmazonLiveProduct,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  compact?: boolean;
  articleSlug?: string;
}

export default function AmazonLiveComparisonBlock({
  products,
  compact = false,
  articleSlug,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bundle, setBundle] = useState<AmazonBundleResult | null>(null);
  const [extraAlts, setExtraAlts] = useState<Record<string, AmazonLiveProduct[]>>({});
  const [variationsByKey, setVariationsByKey] = useState<
    Record<string, { dimensions: string[]; variations: AmazonLiveVariation[] }>
  >({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const asinsKey = useMemo(
    () => products.map((p) => p.asinES || "").join("|"),
    [products]
  );
  const queriesKey = useMemo(
    () => products.map((p) => p.queryES).join("|"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setBundle(null);
      return;
    }

    const controller = new AbortController();
    const asins = products.map((p) => p.asinES).filter(Boolean);
    const searchQueries = products.map((p) => p.queryES).filter(Boolean);
    const firstAsin = products.find((p) => p.asinES)?.asinES || null;

    fetchAmazonBundle({
      asins,
      searchQueries,
      variationAsin: firstAsin,
      country: "ES",
      signal: controller.signal,
    }).then(async (res) => {
      if (controller.signal.aborted) return;
      setBundle(res);

      if (!res.live) return;

      // Map initial variations if returned for firstAsin
      if (firstAsin && res.variations.length > 1) {
        setVariationsByKey((prev) => ({
          ...prev,
          [firstAsin.toUpperCase()]: {
            dimensions: res.dimensions,
            variations: res.variations,
          },
        }));
      } else {
        // Resolve variations for the primary resolved product if it came via SearchItems
        const firstResolved = resolveLiveProductMatch(products[0], res).primary;
        if (firstResolved?.asin) {
          const vRes = await fetchAmazonVariations(firstResolved.asin);
          if (!controller.signal.aborted && vRes.variations.length > 1) {
            setVariationsByKey((prev) => ({
              ...prev,
              [firstResolved.asin.toUpperCase()]: vRes,
            }));
          }
        }
      }

      // Auto-fetch in-stock alternatives if any resolved item is OOS and lacks in-stock siblings
      for (const prod of products) {
        const { primary, searchHits } = resolveLiveProductMatch(prod, res);
        if (primary?.is_out_of_stock) {
          const hasInStock = searchHits.some(
            (s) => s.in_stock && !s.is_out_of_stock && s.asin !== primary.asin
          );
          if (!hasInStock) {
            const alts = await fetchAmazonSearchAlternatives(prod.queryES, 4);
            if (!controller.signal.aborted && alts.length > 0) {
              setExtraAlts((prev) => ({ ...prev, [prod.queryES]: alts }));
            }
          }
        }
      }
    });

    return () => controller.abort();
  }, [region, asinsKey, queriesKey, products]);

  const resolvedRows = useMemo(() => {
    return products.map((product) => {
      const { primary, searchHits } = resolveLiveProductMatch(product, bundle);
      const mergedAlts = extraAlts[product.queryES]?.length
        ? extraAlts[product.queryES]
        : searchHits;
      const asinKey = (primary?.asin || product.asinES || "").toUpperCase();
      const varEntry = asinKey ? variationsByKey[asinKey] : undefined;
      return {
        product,
        liveItem: primary,
        alternatives: mergedAlts,
        variations: varEntry?.variations || [],
        variationDimensions: varEntry?.dimensions || [],
      };
    });
  }, [products, bundle, extraAlts, variationsByKey]);

  const hasAnyLivePrice =
    region === "ES" &&
    resolvedRows.some((r) => Boolean(r.liveItem && r.liveItem.price_display));

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return null;
    const timestamps = resolvedRows
      .map((r) => r.liveItem?.fetched_at)
      .filter((t): t is string => Boolean(t));
    if (timestamps.length === 0) return null;
    return formatAmazonFetchedAt(timestamps[0]);
  }, [region, resolvedRows]);

  if (products.length === 0) return null;

  return (
    <div className="space-y-5">
      {/* View Mode Switcher (Tarjetas / Tabla Comparativa) */}
      {products.length >= 2 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#100d0c]/12 bg-white/75 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
              {products.length} modelos auditados
            </span>
            {hasAnyLivePrice && (
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                Amazon.es en directo
              </span>
            )}
          </div>

          <div
            role="group"
            aria-label="Modo de visualización de productos"
            className="inline-flex rounded-full border border-[#100d0c]/15 bg-[#ece0d8]/80 p-1"
          >
            <button
              type="button"
              aria-pressed={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-3.5 py-1 text-xs font-black transition-colors ${
                viewMode === "cards"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`rounded-full px-3.5 py-1 text-xs font-black transition-colors ${
                viewMode === "table"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        </div>
      )}

      {viewMode === "cards" || products.length < 2 ? (
        <div className="space-y-6">
          {resolvedRows.map((row, idx) => (
            <AmazonProductCard
              key={row.product.name}
              product={row.product}
              rankIndex={compact ? undefined : idx}
              compact={compact}
              liveItem={row.liveItem}
              alternatives={row.alternatives}
              variations={row.variations}
              variationDimensions={row.variationDimensions}
              region={region}
              articleSlug={articleSlug}
            />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-[#100d0c]/15 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead className="bg-[#100d0c] text-[#ece0d8]">
              <tr>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Modelo</th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                  Especificaciones
                </th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Ideal para</th>
                {hasAnyLivePrice && (
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                    Amazon.es
                  </th>
                )}
                <th className="px-4 py-3.5 text-right font-mono text-xs font-bold uppercase">
                  Enlace
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#100d0c]/10">
              {resolvedRows.map((row, idx) => {
                const isLive = region === "ES" && Boolean(row.liveItem);
                const price = isLive ? row.liveItem?.price_display : null;
                const listPrice =
                  isLive && price ? row.liveItem?.list_price_display : null;
                const savingsPct =
                  isLive && price ? row.liveItem?.savings_percentage : null;
                const thumb = isLive
                  ? row.liveItem?.image_medium_url || row.liveItem?.image_large_url
                  : null;

                return (
                  <tr key={row.product.name} className="hover:bg-[#faf5f2]">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        {thumb && (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1.5">
                            <img
                              src={thumb}
                              alt={row.product.name}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[11px] font-bold text-[#c8101a]">
                              #{idx + 1}
                            </span>
                            {row.product.badge && (
                              <span className="rounded-full bg-[#c8101a]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#c8101a]">
                                {row.product.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-black text-[#100d0c]">{row.product.name}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 font-mono text-xs text-[#100d0c]/80">
                      <div className="space-y-1">
                        {row.product.weightSpec && <div>Peso: {row.product.weightSpec}</div>}
                        {row.product.sizeSpec && <div>Medida: {row.product.sizeSpec}</div>}
                        {row.product.materialSpec && <div>{row.product.materialSpec}</div>}
                      </div>
                    </td>

                    <td className="px-4 py-4 text-xs text-[#100d0c]/85">
                      {row.product.bestFor}
                    </td>

                    {hasAnyLivePrice && (
                      <td className="px-4 py-4">
                        {price ? (
                          <div className="space-y-1">
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-mono text-sm font-black text-[#100d0c]">
                                {price}
                              </span>
                              {listPrice && listPrice !== price && (
                                <span className="font-mono text-[11px] text-[#100d0c]/50 line-through">
                                  {listPrice}
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {savingsPct && savingsPct > 0 && (
                                <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                                  -{savingsPct}%
                                </span>
                              )}
                              {row.liveItem?.is_out_of_stock ? (
                                <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-800">
                                  Sin stock
                                </span>
                              ) : row.liveItem?.in_stock ? (
                                <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                                  ✓ En stock
                                </span>
                              ) : null}
                            </div>
                          </div>
                        ) : (
                          <span className="font-mono text-xs text-[#100d0c]/55">
                            Consultar en Amazon
                          </span>
                        )}
                      </td>
                    )}

                    <td className="px-4 py-4 text-right">
                      <AmazonButton
                        queryES={row.product.queryES}
                        queryUS={row.product.queryUS}
                        asinES={row.liveItem?.asin || row.product.asinES}
                        asinUS={row.product.asinUS}
                        liveUrl={row.liveItem?.detail_page_url}
                        livePrice={price}
                        isLiveES={isLive}
                        articleSlug={articleSlug}
                        articleTitle={row.product.name}
                        label="Ver"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {latestFetchedAt && (
            <p className="border-t border-[#100d0c]/10 bg-[#faf6f3] px-4 py-2.5 text-[11px] text-[#100d0c]/65">
              Precios y disponibilidad de Amazon España consultados el {latestFetchedAt}. Los
              importes pueden variar en el momento de la compra.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
