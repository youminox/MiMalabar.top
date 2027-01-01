"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { detectUserAmazonRegion, REGION_EVENT, type AmazonRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  resolveLiveProductMatch,
  type AmazonBundleResult,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseStarProduct {
  id: string;
  name: string;
  badge: string;
  discipline: string;
  specs: string;
  highlight: string;
  reviewSlug: string;
  queryES: string;
  queryUS: string;
  asinES?: string;
}

const STAR_PRODUCTS: ShowcaseStarProduct[] = [
  {
    id: "cyclone-quartz-v2",
    name: "Juggle Dream Cyclone Quartz V2",
    badge: "Top Ventas Diábolo",
    discipline: "Diábolo Triple Rodamiento",
    specs: "225 g · 105 mm · TPE translúcido",
    highlight:
      "Giro libre hasta 20 veces más prolongado para aprender aceleraciones, látigos y grinds sin frustración.",
    reviewSlug: "juggle-dream-cyclone-quartz-v2-diabolo",
    queryES: "Juggle Dream Cyclone Quartz V2 diabolo",
    queryUS: "Juggle Dream Cyclone Quartz V2 diabolo",
  },
  {
    id: "zeekio-taylor-tries",
    name: "Zeekio Taylor Tries (Set de 3)",
    badge: "Referencia Pelotas",
    discipline: "Pelotas Beanbag 12 Paneles",
    specs: "110 g · 62 mm · Relleno de mijo",
    highlight:
      "Caída muerta sin rebote y diámetro compacto de 62 mm para progresar de 3 a 5 pelotas con agarre suave.",
    reviewSlug: "zeekio-taylor-tries-pelotas-malabares",
    queryES: "Zeekio Taylor Tries pelotas malabares",
    queryUS: "Zeekio Taylor Tries juggling balls",
  },
  {
    id: "henrys-pirouette",
    name: "Henrys Pirouette Training / Grip",
    badge: "Estándar Clavas Pro",
    discipline: "Clavas Profesionales",
    specs: "218 g · 52 cm · Alma de fresno",
    highlight:
      "La maza de referencia en escuelas europeas y escenarios por su giro estable y mango envuelto equilibrado.",
    reviewSlug: "henrys-pirouette-clavas-malabares",
    queryES: "Henrys Pirouette clavas malabares",
    queryUS: "Henrys Pirouette juggling clubs",
  },
  {
    id: "krom-kendama-pop",
    name: "Krom Kendama Pop",
    badge: "Top Skill Toy",
    discipline: "Kendama de Madera de Haya",
    specs: "150 g · 18 cm · Pintura mate antideslizante",
    highlight:
      "Copas anchas y balance preciso para clavar Spike, Lighthouse y Lunar desde el primer día.",
    reviewSlug: "krom-kendama-pop-analisis",
    queryES: "Krom Kendama Pop",
    queryUS: "Krom Kendama Pop",
  },
];

interface AmazonHomeShowcaseProps {
  publishedSlugs?: string[];
}

export default function AmazonHomeShowcase({ publishedSlugs = [] }: AmazonHomeShowcaseProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [bundle, setBundle] = useState<AmazonBundleResult | null>(null);
  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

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

  useEffect(() => {
    if (region !== "ES") {
      setBundle(null);
      return;
    }
    const controller = new AbortController();
    fetchAmazonBundle({
      asins: STAR_PRODUCTS.map((p) => p.asinES).filter(Boolean),
      searchQueries: STAR_PRODUCTS.map((p) => p.queryES),
      country: "ES",
      signal: controller.signal,
    }).then((res) => {
      if (!controller.signal.aborted) setBundle(res);
    });
    return () => controller.abort();
  }, [region]);

  const fetchedLabel = useMemo(() => {
    if (region !== "ES" || !bundle?.live) return null;
    for (const p of STAR_PRODUCTS) {
      const { primary } = resolveLiveProductMatch(p, bundle);
      if (primary?.price_display && primary.fetched_at) {
        return formatAmazonFetchedAt(primary.fetched_at);
      }
    }
    return null;
  }, [region, bundle]);

  return (
    <section
      id="vitrina-amazon"
      aria-label="Material estrella de malabares en Amazon"
      className="scroll-mt-24 border-y border-[#100d0c]/12 bg-[#f5ece6] py-16 sm:py-20"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#c8101a]/12 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
              Vitrina de Material Estrella ·{" "}
              {region === "ES" ? "Amazon España" : "Amazon USA / Latam"}
            </span>
            <h2
              className="ravel-h mt-3"
              style={{ fontSize: "clamp(32px, 4.8vw, 62px)" }}
            >
              Los 4 imprescindibles del malabarista.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#100d0c]/75 sm:text-base">
              Selección directa de nuestros modelos más probados en pelotas, diábolo de triple
              rodamiento, clavas y kendama con enlace geolocalizado a Amazon.
            </p>
          </div>
          <Link href="/selector-de-malabares/" className="more">
            Abrir Selector Interactivo
          </Link>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STAR_PRODUCTS.map((item) => {
            const { primary, searchHits } = resolveLiveProductMatch(item, bundle);
            const isLiveES = region === "ES" && Boolean(primary);
            const imageUrl = isLiveES
              ? primary?.image_large_url || primary?.image_medium_url || null
              : null;
            const priceDisplay = isLiveES ? primary?.price_display || null : null;
            const listPriceDisplay =
              isLiveES && priceDisplay ? primary?.list_price_display || null : null;
            const savingsPct =
              isLiveES && priceDisplay ? primary?.savings_percentage || null : null;
            const outOfStock = isLiveES && Boolean(primary?.is_out_of_stock);
            const inStock =
              isLiveES && !outOfStock && Boolean(primary?.in_stock) && Boolean(priceDisplay);
            const altInStock = outOfStock
              ? searchHits.find(
                  (h) => h.in_stock && !h.is_out_of_stock && h.asin !== primary?.asin
                )
              : null;

            return (
              <article
                key={item.id}
                data-reveal=""
                className="flex flex-col justify-between rounded-3xl border border-[#100d0c]/15 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
              >
                <div>
                  {imageUrl && (
                    <div className="mb-4 flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3">
                      <img
                        src={imageUrl}
                        alt={primary?.title || item.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#ece0d8]">
                      {item.badge}
                    </span>
                    {savingsPct && savingsPct > 0 && (
                      <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                        -{savingsPct}%
                      </span>
                    )}
                    {inStock && (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                        ✓ En stock
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 font-mono text-[11px] font-bold uppercase text-[#0a2a9c]">
                    {item.discipline}
                  </p>
                  <h3 className="mt-1 text-lg font-black leading-snug tracking-[-0.025em] text-[#100d0c]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] font-semibold text-[#100d0c]/65">
                    {item.specs}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#100d0c]/80">
                    {item.highlight}
                  </p>

                  {priceDisplay && (
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="font-mono text-xl font-black text-[#100d0c]">
                        {priceDisplay}
                      </span>
                      {listPriceDisplay && listPriceDisplay !== priceDisplay && (
                        <span className="font-mono text-xs text-[#100d0c]/50 line-through">
                          {listPriceDisplay}
                        </span>
                      )}
                    </div>
                  )}

                  {outOfStock && (
                    <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-[11px] text-amber-900">
                      <p className="font-bold">⚠ Temporalmente sin stock</p>
                      {altInStock?.detail_page_url && (
                        <a
                          href={altInStock.detail_page_url}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="mt-1 inline-block font-bold text-[#c8101a] underline"
                        >
                          Ver alternativa en stock →
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-col gap-2.5 pt-3">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={primary?.asin || item.asinES}
                    liveUrl={primary?.detail_page_url}
                    livePrice={priceDisplay}
                    isLiveES={isLiveES}
                    articleSlug={item.reviewSlug}
                    articleTitle={item.name}
                    category="home_showcase"
                    label="Ver en Amazon"
                  />
                  {publishedSet.has(item.reviewSlug) && (
                    <Link
                      href={`/${item.reviewSlug}/`}
                      className="text-center text-xs font-black text-[#0a2a9c] underline underline-offset-4 hover:text-[#c8101a]"
                    >
                      Leer análisis completo →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {fetchedLabel && (
          <p className="mt-5 text-xs text-[#100d0c]/60">
            Precios y disponibilidad de Amazon España consultados el {fetchedLabel} (sujetos a
            cambios). Enlaces de afiliado sin coste adicional para ti.
          </p>
        )}
      </div>
    </section>
  );
}
