# MiMalabar.top

Plataforma especializada en español sobre malabares y habilidades circenses para principiantes, aficionados y artistas profesionales. Incluye una portada cinematográfica interactiva basada en **Ravel Scroll Film** adaptada al malabarismo (escenario fijado por scroll `700svh` a 60fps con interpolación cúbica monótona de Hermite, riel lateral con pelota de 12 paneles en rotación y estela parabólica roja SVG auto-dibujable), un **Selector Interactivo de Materiales**, un **Registro de Progreso de Práctica con Validador Matemático Siteswap** y **280 artículos SEO verificados (0% canibalización)** con monetización geolocalizada en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura Técnica y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`, capa `server-only`, costo `$0 USD`).
- **Herramienta 1 — Selector Interactivo de Material (`/selector-de-malabares/` y Home `#selector`):** Base de 28 modelos reales de Amazon (Zeekio, Higgins Brothers, Speevers, Play Juggling, Juggle Dream, Henrys, Sundia, Fun in Motion Toys, UltraPoi, Sweets Kendamas, Krom, QU-AX, Indo Board y Gibbon) con diagnóstico ergonómico automático (peso/diámetro de pelota según tamaño de mano, longitud de cuerda de diábolo por estatura, medida de rueda de monociclo según entrepierna) y Top 3 recomendado.
- **Herramienta 2 — Registro de Progreso y Validador Siteswap (`/progreso-de-practica/` y Home `#progreso`):** Cuaderno persistente en `localStorage` para registrar récords personales (`PR`), *Flashes*, *Qualifies*, cronómetro con cadencia BPM, exportación JSON y validador matemático *Siteswap* en vivo.
- **280 Artículos Únicos Verificados (0% Canibalización · 8 Clusters):**
  - **140 artículos transaccionales** (`16 top-ranking`, `64 single-product`, `32 product-type`, `12 brand`, `16 vs-comparison`) con mínimo estricto de `1,100` palabras, tablas técnicas reales, pros/contras y tarjetas Amazon (`rel="nofollow sponsored"`).
  - **140 artículos informativos** basados en tendencias reales de búsqueda en español (cascada 3 pelotas, *Mills Mess*, *Siteswap*, neuroplasticidad Oxford, técnicas de diábolo, clavas y *passing*, aros y platos chinos, *poi/flow arts*, *flower stick*, kendama y equilibrio en monociclo/rola bola/slackline) con mínimo estricto de `850` palabras y `0` imágenes.
- **Imágenes WebP (`< 100 KB`):** Exactamente **20 fotografías realistas** (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`, `output_format: "webp"`) asignadas exclusivamente a los 20 artículos transaccionales estrella de la Ola Inicial para la galería visual de la Home.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo `$0`):** **56 artículos activos el Día 1 (20% = 7 por cluster)** + **224 artículos en bóveda (80%)** liberándose automáticamente en goteo diario uniforme (`56/mes = 20% mensual`, 1–2/día) durante 120 días en orden Round-Robin anti-canibalización, con soporte `VAULT_PAUSE_UNTIL`.
- **Chat IA en Español (`gpt-4o-mini`) + Rastreo Global 0 ms de Clics Amazon:** Conectado a Supabase (`mimalabar-chat`, `mimalabar_chat_clicks`) y gestionable desde `charlielingan.com/es/admin`.
- **Google AdSense & Legal E-E-A-T:** Auto Ads limpio (`ca-pub-1070738569472471`), `public/ads.txt`, políticas legales completas, `/mapa-del-sitio/` y página oficial del propietario `/carlos-eden-lingan-borja/`.

## Comandos Útiles
- `npm run build` — Compilación de producción Next.js 16 (Turbopack)
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización y calendario de goteo de `data/seo-plan.json`
- `node scripts/rebuild-article-index.mjs` — Reconstruir índice ligero `data/article-index.json`
- `node scripts/validate-articles.mjs --require-all` — Validación SEO, extensión mínima, tablas, productos Amazon y 0 clichés en los 280 artículos
- `node scripts/audit-site.mjs` — Auditoría integral (280 artículos, 20 WebP `< 100 KB`, Amazon, click tracker, AdSense, Footer, `/carlos-eden-lingan-borja/` y `server-only`)
- `node scripts/manage_vault.mjs status` — Estado de artículos activos vs bóveda y calendario mensual
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda
- `node scripts/generate-image.mjs --all-required` — Pipeline de imágenes con tope estricto de 20

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru · `info@charlielingan.com`).
