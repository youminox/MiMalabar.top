import type { Metadata } from "next";
import Link from "next/link";
import RavelMalabarScrollFilm from "@/components/home/RavelMalabarScrollFilm";
import RavelMalabarShowcaseSection from "@/components/home/RavelMalabarShowcaseSection";
import AmazonHomeShowcase from "@/components/AmazonHomeShowcase";
import JugglingMaterialSelector from "@/components/JugglingMaterialSelector";
import PracticeProgressTracker from "@/components/PracticeProgressTracker";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Malabares, Artes Circenses, Selector de Material y Progreso`,
  description:
    "Plataforma en español especializada en malabares y habilidades circenses. Selector interactivo de pelotas, diábolos, clavas, aros, platos chinos y accesorios en Amazon, registro de progreso de práctica con validador Siteswap y guías técnicas.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Guía Especializada de Malabares y Artes Circenses`,
    description:
      "Selector interactivo de equipo, registro de récords con validador Siteswap y rankings reales de malabares en Amazon España y USA/Latam.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Qué pelotas de malabares son mejores para empezar desde cero?",
    a: "Para principiantes recomendamos pelotas tipo beanbag rellenas de mijo o grano (62–67 mm, 110–130 g) como las Zeekio Taylor Tries, Higgins Brothers Pro o Speevers Xballs. Al caer al suelo no botan ni ruedan lejos, lo que ahorra fatiga y acelera la memoria muscular de la cascada.",
  },
  {
    q: "¿Conviene más un diábolo de triple rodamiento o de eje fijo?",
    a: "Un diábolo de triple rodamiento (como el Juggle Dream Cyclone Quartz V2 o el Sundia Shining) gira hasta 20 veces más tiempo en una sola dirección, facilitando trucos largos y grinds desde la primera semana. El eje fijo (como el Henrys Circus) sigue siendo preferido en escuelas clásicas para dominar el ascensor sin trucos mecánicos.",
  },
  {
    q: "¿Cuánto tiempo se tarda en aprender a hacer malabares con 3 pelotas?",
    a: "Con sesiones cortas de 15 minutos diarios practicando la progresión de 1 pelota, 2 pelotas cruzadas y 3 pelotas (cascada), la mayoría de adultos y niños mayores de 8 años consigue sus primeros Flashes en 2 a 4 días y una cascada continua estable en 1 a 2 semanas.",
  },
  {
    q: "¿Cómo funcionan las recomendaciones de Amazon España y USA/Latinoamérica?",
    a: "Nuestro sistema detecta automáticamente tu región (y puedes cambiarla arriba entre España y USA/Latam) para dirigirte a Amazon.es o Amazon.com mediante enlaces de afiliado directos sin coste adicional para ti.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
        inLanguage: "es",
        description:
          "Plataforma especializada en malabares, habilidades circenses, selector de materiales y registro de progreso de práctica.",
      },
      {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      {/* 1. Ravel Scroll-Scrubbed Circus Cinematography Hero (700svh) */}
      <RavelMalabarScrollFilm />

      {/* 2. Ravel Self-Drawing Crimson Parabolic Thread Showcase */}
      <RavelMalabarShowcaseSection />

      {/* 2b. Live Amazon Creators ES / Hybrid Star Products Showcase */}
      <AmazonHomeShowcase publishedSlugs={publishedSlugs} />

      {/* 3. Mandatory Featured Gallery of Transactional Articles WITH Real WebP Photos (< 100 KB) */}
      {featuredWithPhotos.length > 0 && (
        <section id="destacados" className="scroll-mt-24 bg-[#ece0d8] py-16 sm:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-[#c8101a]/12 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
                  Rankings y Análisis Estrella · Fotografía Real
                </span>
                <h2
                  className="ravel-h mt-3"
                  style={{ fontSize: "clamp(36px, 5.6vw, 76px)" }}
                >
                  Comparativas destacadas en Amazon.
                </h2>
                <p className="mt-3 max-w-2xl text-base text-[#100d0c]/75">
                  Los {featuredWithPhotos.length} rankings pilares y modelos superventas auditados
                  con pesos reales, materiales y enlaces directos a Amazon España y USA/Latam.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Explorar archivo completo
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#100d0c]/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-xl"
                >
                  {item.image && (
                    <div className="overflow-hidden bg-[#e0d4ce]">
                      <img
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        width={item.imageWidth || 840}
                        height={item.imageHeight || 560}
                        loading="lazy"
                        className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#c8101a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                        {item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Ranking"}
                      </span>
                      <span className="font-mono text-[11px] text-[#100d0c]/55">
                        {item.readTime}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-black leading-snug tracking-[-0.025em] text-[#100d0c] transition-colors group-hover:text-[#c8101a]">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#100d0c]/75 line-clamp-2">
                      {item.metaDescription}
                    </p>
                    <span className="mt-3 text-xs font-black text-[#c8101a]">
                      Ver comparativa →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Interactive Tool 1: Selector de Materiales */}
      <section id="selector" className="scroll-mt-24 bg-[#e4d6cd] py-16 sm:py-24">
        <div className="wrap">
          <JugglingMaterialSelector publishedSlugs={publishedSlugs} />
        </div>
      </section>

      {/* 5. Interactive Tool 2: Practice Progress Logbook & Siteswap Validator */}
      <section id="progreso" className="scroll-mt-24 bg-[#ece0d8] py-16 sm:py-24">
        <div className="wrap">
          <PracticeProgressTracker />
        </div>
      </section>

      {/* 6. 8-Cluster Thematic Silo Directory */}
      <section className="bg-[#100d0c] py-16 text-[#ece0d8] sm:py-24">
        <div className="wrap">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            8 Silos Especializados · 0% Canibalización
          </span>
          <h2
            className="mt-4 font-black tracking-[-0.055em] text-white"
            style={{ fontSize: "clamp(36px, 5.4vw, 72px)", lineHeight: 0.92 }}
          >
            Explora por disciplina circense.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#ece0d8]/75">
            Desde tu primera cascada de 3 pelotas hasta el paso a clavas de passing, diábolos de
            competición, cariocas LED y equilibrio en monociclo o rola bola.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                data-reveal=""
                className="group flex flex-col justify-between rounded-3xl border border-white/12 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a] hover:bg-white/[0.08]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{c.icon}</span>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#ff878e]">
                      {clusterCounts.get(c.id) || 0} guías activas
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-black leading-snug text-white group-hover:text-[#ff9da2]">
                    {c.shortName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#ece0d8]/70">{c.description}</p>
                </div>
                <span className="mt-5 text-xs font-black text-[#c8101a]">
                  Entrar al hub →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Featured Informational Learning & Trends Guides (No Images) */}
      {featuredInfo.length > 0 && (
        <section className="bg-[#ece0d8] py-16 sm:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-[#0a2a9c]/12 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0a2a9c]">
                  Aprendizaje, Técnica y Tendencias
                </span>
                <h2
                  className="ravel-h mt-3"
                  style={{ fontSize: "clamp(34px, 5vw, 64px)" }}
                >
                  Guías de coordinación y técnica.
                </h2>
              </div>
              <Link href="/guias/" className="more">
                Ver todas las guías
              </Link>
            </div>

            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfo.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  data-reveal=""
                  className="group flex flex-col justify-between rounded-3xl border border-[#100d0c]/15 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0a2a9c] hover:shadow-lg"
                >
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase text-[#0a2a9c]">
                      Guía · {art.readTime}
                    </span>
                    <h3 className="mt-2.5 text-lg font-black leading-snug tracking-[-0.02em] text-[#100d0c] group-hover:text-[#0a2a9c]">
                      {art.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75 line-clamp-3">
                      {art.metaDescription}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-black text-[#0a2a9c]">Leer guía →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. E-E-A-T Editorial Rigor & Interactive FAQs */}
      <section className="border-t border-[#100d0c]/12 bg-[#e4d6cd] py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Metodología E-E-A-T
            </span>
            <h2 className="ravel-h text-4xl sm:text-5xl">
              Cómo evaluamos cada objeto de malabares.
            </h2>
            <p className="text-base leading-relaxed text-[#100d0c]/80">
              No listamos juguetes genéricos sin criterio. Auditamos pesos reales en gramos,
              diámetros en milímetros, tipo de relleno (mijo, semillas o silicona líquida),
              rodamientos de diábolo y resistencia a impactos repetidos de las marcas líderes en
              Amazon España y USA/Latam.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/sobre-nosotros/" className="more">
                Leer nuestra metodología
              </Link>
              <Link href="/carlos-eden-lingan-borja/" className="more">
                Sobre el propietario
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-[#100d0c]/15 bg-white p-5 open:border-[#c8101a]/50"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black text-[#100d0c]">
                  <span>{faq.q}</span>
                  <span className="text-[#c8101a] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/85">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
