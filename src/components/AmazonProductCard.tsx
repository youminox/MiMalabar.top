"use client";

import { useEffect, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import { detectUserAmazonRegion, REGION_EVENT, type AmazonRegion } from "@/lib/amazon";
import {
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  rankIndex?: number;
  compact?: boolean;
  liveItem?: AmazonLiveProduct | null;
  alternatives?: AmazonLiveProduct[];
  variations?: AmazonLiveVariation[];
  variationDimensions?: string[];
  region?: AmazonRegion;
  articleSlug?: string;
}

export default function AmazonProductCard({
  product,
  rankIndex,
  compact = false,
  liveItem = null,
  alternatives = [],
  variations = [],
  variationDimensions = [],
  region: controlledRegion,
  articleSlug,
}: AmazonProductCardProps) {
  const [internalRegion, setInternalRegion] = useState<AmazonRegion>(controlledRegion || "ES");
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const region = controlledRegion ?? internalRegion;

  useEffect(() => {
    if (controlledRegion) return;
    setInternalRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setInternalRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, [controlledRegion]);

  const activeVariation =
    region === "ES" && variations.length > 1
      ? variations.find((v) => v.asin === selectedVariationAsin) || null
      : null;

  const isLiveES = region === "ES" && Boolean(liveItem || activeVariation);

  const activeImageUrl = isLiveES
    ? activeVariation?.image_url || liveItem?.image_large_url || liveItem?.image_medium_url || null
    : null;

  useEffect(() => {
    setImgFailed(false);
  }, [activeImageUrl]);

  // Strict Hybrid Mode: ONLY display EUR price/discount/stock when ES & live with price_display
  const activePriceDisplay = isLiveES
    ? activeVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPriceDisplay =
    isLiveES && activePriceDisplay
      ? activeVariation?.list_price_display ?? liveItem?.list_price_display ?? null
      : null;
  const activeSavingsPct =
    isLiveES && activePriceDisplay
      ? activeVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
      : null;
  const activeOutOfStock = isLiveES
    ? Boolean(activeVariation ? activeVariation.is_out_of_stock : liveItem?.is_out_of_stock)
    : false;
  const activeInStock =
    isLiveES &&
    !activeOutOfStock &&
    Boolean(activeVariation ? activeVariation.in_stock : liveItem?.in_stock) &&
    Boolean(activePriceDisplay);
  const activeDetailUrl = isLiveES
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;
  const activeAsin = isLiveES ? activeVariation?.asin || liveItem?.asin : product.asinES;
  const fetchedLabel = isLiveES && activePriceDisplay ? formatAmazonFetchedAt(liveItem?.fetched_at) : null;

  const inStockAlternatives = isLiveES && activeOutOfStock
    ? alternatives
        .filter((alt) => alt.in_stock && !alt.is_out_of_stock && alt.asin !== activeAsin)
        .slice(0, 3)
    : [];

  return (
    <article
      data-reveal=""
      className="group rounded-3xl border border-[#100d0c]/15 bg-white/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/45 hover:shadow-xl sm:p-7"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        {/* Live Amazon HD Product Photo in Clean White Frame (when ES & available) */}
        {activeImageUrl && (
          <div className="flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3 sm:h-36 sm:w-36">
            {!imgFailed ? (
              <img
                src={activeImageUrl}
                alt={activeVariation?.title || liveItem?.title || product.name}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <span className="font-mono text-xs font-bold uppercase text-[#100d0c]/45">
                Amazon.es
              </span>
            )}
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {typeof rankIndex === "number" && (
              <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#100d0c] px-2.5 font-mono text-xs font-bold text-[#ece0d8]">
                #{rankIndex + 1}
              </span>
            )}
            {product.badge && (
              <span className="inline-flex rounded-full bg-[#c8101a]/12 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
                {product.badge}
              </span>
            )}
            {activeInStock && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                ✓ En stock
              </span>
            )}
            {activeSavingsPct && activeSavingsPct > 0 && (
              <span className="inline-flex rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                -{activeSavingsPct}%
              </span>
            )}
          </div>

          <h3 className="text-2xl font-black tracking-[-0.03em] text-[#100d0c] sm:text-[26px]">
            {product.name}
          </h3>
          <p className="text-sm font-semibold text-[#0a2a9c]">Ideal para: {product.bestFor}</p>

          {/* Live ES Pricing Block (STRICT: only when ES + live + price_display) */}
          {activePriceDisplay && (
            <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
              <span className="font-mono text-2xl font-black tracking-tight text-[#100d0c]">
                {activePriceDisplay}
              </span>
              {activeListPriceDisplay && activeListPriceDisplay !== activePriceDisplay && (
                <span className="font-mono text-sm text-[#100d0c]/50 line-through">
                  {activeListPriceDisplay}
                </span>
              )}
              <span className="font-mono text-[11px] font-semibold text-[#100d0c]/60">
                Amazon España
              </span>
            </div>
          )}
        </div>

        <div className="shrink-0">
          <AmazonButton
            queryES={product.queryES}
            queryUS={product.queryUS}
            asinES={activeAsin || product.asinES}
            asinUS={product.asinUS}
            liveUrl={activeDetailUrl}
            livePrice={activePriceDisplay}
            isLiveES={isLiveES}
            articleSlug={articleSlug}
            articleTitle={product.name}
            label={activeOutOfStock ? "Ver disponibilidad" : "Ver en Amazon"}
          />
        </div>
      </div>

      {/* Out of stock amber alert + automatic in-stock alternatives */}
      {isLiveES && activeOutOfStock && (
        <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-amber-800">
            ⚠ Temporalmente sin stock en Amazon.es
          </p>
          <p className="mt-1 text-xs leading-relaxed text-amber-900">
            Este modelo concreto figura ahora mismo sin disponibilidad inmediata en Amazon España.
            {inStockAlternatives.length > 0
              ? " Aquí tienes alternativas equivalentes en stock ahora mismo:"
              : " Puedes comprobar si hay otros vendedores o variantes disponibles en el botón de Amazon."}
          </p>
          {inStockAlternatives.length > 0 && (
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {inStockAlternatives.map((alt) => (
                <a
                  key={alt.asin}
                  href={alt.detail_page_url || "#"}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                >
                  {(alt.image_medium_url || alt.image_large_url) && (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                      <img
                        src={alt.image_medium_url || alt.image_large_url || ""}
                        alt={alt.title || "Alternativa en stock"}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-bold text-[#100d0c]">
                      {alt.title || alt.asin}
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      {alt.price_display && (
                        <span className="font-mono text-xs font-black text-[#c8101a]">
                          {alt.price_display}
                        </span>
                      )}
                      <span className="font-mono text-[10px] font-bold text-emerald-700">
                        ✓ En stock
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Interactive GetVariations Selector (only when ES & variations.length > 1) */}
      {isLiveES && variations.length > 1 && (
        <div className="mt-4 rounded-2xl border border-[#100d0c]/12 bg-[#faf6f3] p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
            Variantes disponibles en Amazon.es
            {variationDimensions.length > 0 ? ` (${variationDimensions.join(" · ")})` : ""}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {variations.map((v) => {
              const isSelected = (activeVariation?.asin || liveItem?.asin) === v.asin;
              return (
                <button
                  key={v.asin}
                  type="button"
                  onClick={() => setSelectedVariationAsin(v.asin)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all ${
                    isSelected
                      ? "border-[#c8101a] bg-[#100d0c] text-white"
                      : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                  }`}
                >
                  <span>{v.label}</span>
                  {v.price_display && (
                    <span className="font-mono text-[11px] opacity-85">{v.price_display}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {(product.weightSpec || product.sizeSpec || product.materialSpec || product.levelSpec) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.weightSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Peso: {product.weightSpec}
            </span>
          )}
          {product.sizeSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Medida: {product.sizeSpec}
            </span>
          )}
          {product.materialSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Material: {product.materialSpec}
            </span>
          )}
          {product.levelSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Nivel: {product.levelSpec}
            </span>
          )}
        </div>
      )}

      <p className="mt-4 text-[16px] leading-relaxed text-[#100d0c]/85">{product.analysis}</p>

      {!compact && product.keySpecs?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#100d0c]/12 bg-[#faf6f3] px-3 py-1 text-xs font-semibold text-[#100d0c]/80"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      {!compact && (product.pros?.length > 0 || product.cons?.length > 0) && (
        <div className="mt-5 grid gap-4 border-t border-[#100d0c]/10 pt-5 sm:grid-cols-2">
          {product.pros?.length > 0 && (
            <div className="rounded-2xl bg-[#0a2a9c]/[0.05] p-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                Puntos fuertes
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
                {product.pros.map((pro) => (
                  <li key={pro} className="flex gap-2">
                    <span className="font-black text-[#0a2a9c]">✓</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.cons?.length > 0 && (
            <div className="rounded-2xl bg-[#c8101a]/[0.05] p-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                Aspectos a valorar
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
                {product.cons.map((con) => (
                  <li key={con} className="flex gap-2">
                    <span className="font-black text-[#c8101a]">–</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <span className="text-xs text-[#100d0c]/60">
          {fetchedLabel
            ? `Precio y disponibilidad en Amazon.es consultados el ${fetchedLabel} (sujetos a cambios).`
            : "Enlace directo geolocalizado · Comprueba disponibilidad y precio actualizado en Amazon."}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeAsin || product.asinES}
          asinUS={product.asinUS}
          liveUrl={activeDetailUrl}
          livePrice={activePriceDisplay}
          isLiveES={isLiveES}
          articleSlug={articleSlug}
          articleTitle={product.name}
          label="Comprobar en Amazon"
        />
      </div>
    </article>
  );
}
