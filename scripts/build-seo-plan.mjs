#!/usr/bin/env node
/**
 * Builds the audited 280-entry compact data/seo-plan.json for MiMalabar.top:
 * - 140 Transactional: 16 top-ranking, 64 single-product, 32 product-type, 12 brand, 16 vs-comparison
 * - 140 Informational: 100% unique Spanish techniques, Siteswap, neuroscience, circus balance & Google Trends topics
 * - Exactly 20 requiresImage=true (16 top-ranking + 4 flagship single-product), all indexed on Day 1
 * - 56 Day-1 indexed (20% = 7 per cluster: 4 TX + 3 INFO) + 224 Vault (80% across 120 days = 56/30d = 20%/mo)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-29";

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

// Helper to add days to ISO date
function addDays(iso, days) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// 1) 16 TOP-RANKING (2 per cluster — ALL 16 requiresImage=true, Day-1 indexed)
const TOP_RANKINGS = [
  // Cluster 1: pelotas-de-malabares
  {
    cluster: "pelotas-de-malabares",
    slug: "mejores-pelotas-de-malabares-calidad-precio",
    primaryKeyword: "mejores pelotas de malabares",
    secondaryKeywords: ["bolas de malabares amazon", "pelotas malabares principiantes", "beanbag mijo", "set 3 pelotas malabares"],
    title: "Mejores Pelotas de Malabares Calidad-Precio en Amazon",
    metaDescription: "Comparativa real de las mejores pelotas de malabares en Amazon: Zeekio Taylor Tries, Higgins Brothers Pro, Speevers Xballs y Play MMX con pesos exactos.",
    amazonBrandsModels: ["Zeekio Taylor Tries", "Higgins Brothers Pro 130g", "Speevers Xballs", "Play MMX 67mm", "Duncan Juggling Balls"],
    uniqueVisualBrief: "Three hand-stitched crimson and cream leather juggling beanbags arranged with a canvas drawstring pouch on a warm sunlit oak studio bench",
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "mejores-pelotas-malabares-profesionales-escenario",
    primaryKeyword: "mejores pelotas de malabares profesionales",
    secondaryKeywords: ["pelotas malabares escenario", "pelotas rusas silicona", "bolas malabares 5 pelotas", "play sil-x zeekio galaxy"],
    title: "Mejores Pelotas de Malabares Profesionales y de Escenario",
    metaDescription: "Ranking de pelotas profesionales de malabares en Amazon: Play Sil-X 75 mm, Zeekio Galaxy de cuero 12 paneles, Play MMX y Higgins Brothers Pro.",
    amazonBrandsModels: ["Play Sil-X 75mm", "Zeekio Galaxy 12-Panel", "Play MMX 70mm", "Higgins Brothers Pro 130g", "Juggle Dream Contact Acrylic"],
    uniqueVisualBrief: "Five matte professional Russian silicone-filled juggling balls and 12-panel leather balls resting cleanly on a bright rehearsal studio maple floor",
  },
  // Cluster 2: diabolos
  {
    cluster: "diabolos",
    slug: "mejores-diabolos-con-rodamientos-amazon",
    primaryKeyword: "mejores diabolos con rodamientos",
    secondaryKeywords: ["diabolo triple rodamiento", "diabolo eje libre amazon", "cyclone quartz v2 sundia", "diabolo profesional"],
    title: "Mejores Diábolos con Rodamientos en Amazon: Top Calidad-Precio",
    metaDescription: "Análisis y ranking de los mejores diábolos de triple rodamiento en Amazon: Juggle Dream Cyclone Quartz V2, Sundia Shining, Henrys Circus Free y Zeekio Master Spin.",
    amazonBrandsModels: ["Juggle Dream Cyclone Quartz V2", "Sundia Shining Triple Bearing", "Henrys Circus Free", "Zeekio Master Spin", "Juggle Dream Hurricane Extreme"],
    uniqueVisualBrief: "Translucent cobalt and crimson triple-bearing diabolo with anodized aluminum hub resting beside fiberglass handsticks and bright string on warm sandstone",
  },
  {
    cluster: "diabolos",
    slug: "mejores-diabolos-principiantes-ninos",
    primaryKeyword: "mejores diabolos para principiantes y ninos",
    secondaryKeywords: ["diabolo infantil iniciacion", "primer diabolo con palos", "diabolo goma resistente", "juggle dream jester henrys beach"],
    title: "Mejores Diábolos para Principiantes y Niños en Amazon",
    metaDescription: "Comparamos los diábolos más estables, ligeros y resistentes a golpes para niños y principiantes: Juggle Dream Jester, Cyclone Quartz V2 y Henrys Beach.",
    amazonBrandsModels: ["Juggle Dream Jester", "Juggle Dream Cyclone Quartz V2", "Henrys Beach", "Mister Babache Arlequin", "Play Hurricane"],
    uniqueVisualBrief: "Colorful flexible elastomer beginner diabolo paired with smooth wooden handsticks on green sunlit park grass beside a cotton carry bag",
  },
  // Cluster 3: clavas-y-mazas
  {
    cluster: "clavas-y-mazas",
    slug: "mejores-clavas-de-malabares-amazon",
    primaryKeyword: "mejores clavas de malabares",
    secondaryKeywords: ["mazas de malabares amazon", "clavas henrys pirouette play px3", "set 3 clavas malabares", "clavas profesionales"],
    title: "Mejores Clavas y Mazas de Malabares en Amazon: Top 6",
    metaDescription: "Ranking técnico de las mejores clavas de malabares en Amazon: Henrys Pirouette, Play PX3 Sirius, Henrys Loop, Play Prima y Zeekio Pegasus.",
    amazonBrandsModels: ["Henrys Pirouette", "Play PX3 Sirius", "Henrys Loop", "Play Prima One-Piece", "Zeekio Pegasus", "Juggle Dream Air"],
    uniqueVisualBrief: "Set of three white and crimson foil-decorated juggling clubs with wrapped handles standing cleanly on a bright parquet rehearsal stage",
  },
  {
    cluster: "clavas-y-mazas",
    slug: "mejores-kits-de-malabares-completos-amazon",
    primaryKeyword: "mejores kits de malabares completos",
    secondaryKeywords: ["set malabares completo circo", "pack malabares regalo", "kit pelotas clavas aros diabolo", "maletin malabarista"],
    title: "Mejores Kits de Malabares Completos en Amazon: Regalo y Circo",
    metaDescription: "Comparamos los mejores sets completos de malabares con pelotas, clavas, aros, plato chino y diábolo en Amazon para escuelas, familias y artistas.",
    amazonBrandsModels: ["Zeekio Pro Juggling Kit", "Juggle Dream Circus Starter Kit", "Higgins Brothers Complete Set", "Relaxdays Kit Malabares", "Play Circus Workshop Pack"],
    uniqueVisualBrief: "Complete circus juggling kit laid out neatly on a warm linen studio surface with three beanbags, three clubs, rings, a diabolo, and a canvas bag",
  },
  // Cluster 4: aros-y-platos-chinos
  {
    cluster: "aros-y-platos-chinos",
    slug: "mejores-aros-de-malabares-amazon",
    primaryKeyword: "mejores aros de malabares",
    secondaryKeywords: ["aros malabarismo 32 cm", "anillas malabares amazon", "henrys rings play juggling", "aros escenario circo"],
    title: "Mejores Aros de Malabares en Amazon: 24, 32 y 40 cm",
    metaDescription: "Guía comparativa de los mejores aros de malabares en Amazon: Henrys 32,5 cm, Play Juggling Rings, Zeekio Classic 12.75 y Mister Babache.",
    amazonBrandsModels: ["Henrys Juggling Rings 32.5cm", "Play Juggling Rings 32cm", "Zeekio Classic Rings", "Juggle Dream Juggling Rings", "Mister Babache Rings"],
    uniqueVisualBrief: "Five vibrant crimson, cobalt, and ochre flat polypropylene juggling rings overlapping artistically on a sunlit Mediterranean stone bench",
  },
  {
    cluster: "aros-y-platos-chinos",
    slug: "mejores-platos-chinos-de-malabares",
    primaryKeyword: "mejores platos chinos de malabares",
    secondaryKeywords: ["plato chino con varilla", "spinning plate amazon", "platos circo ninos", "juggle dream henrys spinning plate"],
    title: "Mejores Platos Chinos de Malabares con Varilla en Amazon",
    metaDescription: "Ranking de los mejores platos chinos de malabares en Amazon: Juggle Dream, Henrys, Play Spinning Plate y sets escolares con varilla de madera o fibra.",
    amazonBrandsModels: ["Juggle Dream Spinning Plate", "Henrys Spinning Plate", "Play Spinning Plate", "Zeekio Spinning Plate", "Relaxdays Set Platos Chinos"],
    uniqueVisualBrief: "Three colorful flexible circus spinning plates balanced gracefully alongside tapered wooden dowels on a bright sunlit wooden workshop table",
  },
  // Cluster 5: malabares-led-y-flow-arts
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "mejores-pelotas-de-malabares-led-amazon",
    primaryKeyword: "mejores pelotas de malabares led",
    secondaryKeywords: ["bolas malabares luminosas usb", "pelotas malabares con luz", "wes peden glow.0 speevers", "malabares nocturnos"],
    title: "Mejores Pelotas de Malabares LED Recargables en Amazon",
    metaDescription: "Comparativa de pelotas de malabares LED USB en Amazon: Wes Peden Glow.0, Speevers Glow, Play Sil-X LED y Juggle Dream Glow con modos estroboscópicos.",
    amazonBrandsModels: ["Fun in Motion Wes Peden Glow.0", "Speevers Glow LED", "Juggle Dream LED Glow Balls", "Play Sil-X LED", "Zeekio LED Juggling Balls"],
    uniqueVisualBrief: "Three softly glowing translucent RGB LED juggling balls emitting warm amber, cyan, and crimson light on dark slate at twilight dusk",
  },
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "mejores-cariocas-y-poi-led-amazon",
    primaryKeyword: "mejores cariocas y poi led",
    secondaryKeywords: ["poi luminosos flow arts", "cariocas malabares amazon", "ultrapoi orbpoi spinballs", "flowtoys podpoi"],
    title: "Mejores Cariocas y Poi LED en Amazon: Flow Arts y Escenario",
    metaDescription: "Analizamos los mejores poi y cariocas LED en Amazon: UltraPoi OrbPoi, Flowtoys Podpoi v2, Fun in Motion Spinballs y Juggle Dream Tail Poi.",
    amazonBrandsModels: ["UltraPoi OrbPoi", "Fun in Motion Spinballs LED Poi", "Flowtoys Podpoi v2", "UltraPoi HelixPoi", "Juggle Dream Tail Poi"],
    uniqueVisualBrief: "Pair of glowing silicone contact LED poi spheres with clean white nylon tethers and ergonomic knob handles resting on dark slate at blue hour",
  },
  // Cluster 6: flower-sticks-y-kendama
  {
    cluster: "flower-sticks-y-kendama",
    slug: "mejores-flower-sticks-bastones-de-flores",
    primaryKeyword: "mejores flower sticks",
    secondaryKeywords: ["baston de flores malabares", "devil stick silicona amazon", "juggle dream neo play bravo", "baston malabarista"],
    title: "Mejores Flower Sticks (Bastones de Flores) en Amazon",
    metaDescription: "Comparamos los mejores flower sticks con recubrimiento de silicona y flecos en Amazon: Juggle Dream Neo UV, Play Bravo, Henrys y Zeekio.",
    amazonBrandsModels: ["Juggle Dream Neo Flower Stick", "Play Bravo Flower Stick", "Henrys Flower Stick", "Zeekio Flower Stick", "Mister Babache Flower Stick"],
    uniqueVisualBrief: "Silicone-gripped circus flower stick with dark leather tassels and two matching handsticks arranged diagonally on a sunlit rustic pine patio table",
  },
  {
    cluster: "flower-sticks-y-kendama",
    slug: "mejores-kendamas-madera-amazon",
    primaryKeyword: "mejores kendamas",
    secondaryKeywords: ["kendama japones profesional", "sweets kendamas krom pop", "kendama principiantes madera", "comprar kendama amazon"],
    title: "Mejores Kendamas de Madera en Amazon: Sweets, Krom y USA",
    metaDescription: "Top kendamas de haya y arce homologados en Amazon: Sweets Kendamas Prime Radar, Krom Pop, Kendama USA Kaizen y Duncan Komodo.",
    amazonBrandsModels: ["Sweets Kendamas Prime Radar", "Krom Kendama Pop", "Kendama USA Kaizen", "Sweets Kendamas Starter", "Duncan Komodo Kendama"],
    uniqueVisualBrief: "Three artisan Japanese beechwood kendamas with matte crimson, cobalt, and natural wood tamas resting on a clean warm cedar tabletop",
  },
  // Cluster 7: equilibrio-circense
  {
    cluster: "equilibrio-circense",
    slug: "mejores-monociclos-aprender-circo-amazon",
    primaryKeyword: "mejores monociclos para aprender",
    secondaryKeywords: ["monociclo 20 pulgadas amazon", "qu-ax luxus onlyone", "monociclo adultos ninos", "monociclo freestyle circo"],
    title: "Mejores Monociclos para Aprender y Circo en Amazon (16–24\")",
    metaDescription: "Ranking de los mejores monociclos en Amazon según estatura y nivel: QU-AX Luxus 20\", OnlyOne 16\"/20\", QU-AX Muni y Relaxdays ajustable.",
    amazonBrandsModels: ["QU-AX Luxus 20", "OnlyOne 20", "QU-AX Profi", "QU-AX Muni", "Relaxdays Monociclo"],
    uniqueVisualBrief: "Matte black and crimson 20-inch circus unicycle with cream indoor tire leaning neatly beside a bright hardwood gymnasium wall in morning daylight",
  },
  {
    cluster: "equilibrio-circense",
    slug: "mejores-tablas-rola-bola-y-slacklines-equilibrio",
    primaryKeyword: "mejores tablas rola bola y equilibrio circense",
    secondaryKeywords: ["rola bola circo amazon", "tabla equilibrio rodillo indo board", "slackline gibbon classicline", "equilibrio malabares"],
    title: "Mejores Tablas Rola Bola y Slacklines Circenses en Amazon",
    metaDescription: "Comparativa de tablas rola bola con rodillo y slacklines en Amazon: Indo Board Original, Juggle Dream Rola Bola, Play y Gibbon ClassicLine.",
    amazonBrandsModels: ["Indo Board Original", "Juggle Dream Rola Bola", "Play Rola Bola", "Gibbon ClassicLine 15m", "Gibbon JibLine"],
    uniqueVisualBrief: "Birchwood rola bola circus balance board resting horizontally on its cylindrical roller over a textured training mat in a sunlit modern studio",
  },
  // Cluster 8: accesorios-y-manipulacion
  {
    cluster: "accesorios-y-manipulacion",
    slug: "mejores-panuelos-de-malabares-ninos-educacion",
    primaryKeyword: "mejores panuelos de malabares",
    secondaryKeywords: ["panuelos malabares tul", "panuelos psicomotricidad educacion fisica", "juggle dream scarves", "panuelos caida lenta"],
    title: "Mejores Pañuelos de Malabares de Caída Lenta en Amazon",
    metaDescription: "Top pañuelos de tul de 40×40 y 60×60 cm para niños, educación física y terapia ocupacional: Juggle Dream Scarves, Zeekio y packs escolares.",
    amazonBrandsModels: ["Juggle Dream Juggling Scarves 60cm", "Zeekio Juggling Scarves", "Play Juggling Scarves", "Higgins Brothers Scarves"],
    uniqueVisualBrief: "Six translucent jewel-toned silk-nylon juggling scarves in crimson, cobalt, ochre, and emerald draped softly over a sunlit wooden studio stool",
  },
  {
    cluster: "accesorios-y-manipulacion",
    slug: "mejores-bolsas-mochilas-accesorios-malabaristas",
    primaryKeyword: "mejores bolsas y accesorios para malabaristas",
    secondaryKeywords: ["bolsa portaclavas malabares", "mochila equipo circo", "cajas de puros sombrero manipulacion", "accesorios malabares amazon"],
    title: "Mejores Bolsas, Portaclavas y Accesorios para Malabaristas",
    metaDescription: "Guía de compra de bolsas portaclavas, tubos de transporte, footbags, cajas de puros Henrys y sombreros de manipulación disponibles en Amazon.",
    amazonBrandsModels: ["Play Props Tube Bag", "Zeekio Carry Bag", "Henrys Cigar Boxes", "Juggle Dream Manipulation Hat", "Dirtbag Footbag"],
    uniqueVisualBrief: "Organized canvas circus prop duffle bag partially open on a wooden bench revealing neatly packed juggling balls, clubs, and coiled diabolo string",
  },
];

// 2) 64 SINGLE-PRODUCT (top 4 flagship get requiresImage=true + indexed; next 12 star models indexed w/o image; 48 vault)
const SINGLE_PRODUCTS = [
  // === 4 FLAGSHIP WITH IMAGES (requiresImage=true, Day-1 indexed) ===
  {
    flagshipImage: true,
    day1: true,
    cluster: "pelotas-de-malabares",
    slug: "zeekio-taylor-tries-pelotas-malabares",
    primaryKeyword: "zeekio taylor tries pelotas malabares",
    secondaryKeywords: ["zeekio taylor tries analisis", "pelotas 110g 62mm mijo", "opiniones zeekio taylor tries"],
    title: "Zeekio Taylor Tries Signature: Análisis, Peso y Opiniones",
    metaDescription: "Análisis técnico de las pelotas Zeekio Taylor Tries (110 g, 62 mm, 12 paneles): agarre, comportamiento para 3–5 bolas y comparativa frente a Higgins Brothers.",
    amazonBrandsModels: ["Zeekio Taylor Tries Signature", "Higgins Brothers Pro 130g", "Speevers Xballs"],
    uniqueVisualBrief: "Close-up studio photograph of three compact multi-panel stitched leather juggling balls in vibrant cobalt and cream arranged in a triangle on warm oak",
  },
  {
    flagshipImage: true,
    day1: true,
    cluster: "diabolos",
    slug: "juggle-dream-cyclone-quartz-v2-diabolo",
    primaryKeyword: "juggle dream cyclone quartz v2",
    secondaryKeywords: ["diabolo cyclone quartz v2 opiniones", "triple rodamiento juggle dream", "pack cyclone quartz palos fibra"],
    title: "Juggle Dream Cyclone Quartz V2: Análisis del Diábolo Top Ventas",
    metaDescription: "Reseña completa del diábolo Juggle Dream Cyclone Quartz V2 (215 g, triple rodamiento): tiempo de giro, copas TPE translúcidas y rivales en Amazon.",
    amazonBrandsModels: ["Juggle Dream Cyclone Quartz V2", "Sundia Shining Triple Bearing", "Juggle Dream Jester"],
    uniqueVisualBrief: "Editorial close-up of a translucent turquoise triple-bearing diabolo with metal axle and fiberglass handsticks on sunlit stone steps",
  },
  {
    flagshipImage: true,
    day1: true,
    cluster: "clavas-y-mazas",
    slug: "henrys-pirouette-clavas-malabares",
    primaryKeyword: "henrys pirouette clavas malabares",
    secondaryKeywords: ["clavas henrys pirouette training", "henrys pirouette grip peso", "opiniones henrys pirouette"],
    title: "Henrys Pirouette: Análisis Técnico de la Clava Más Vendida",
    metaDescription: "Evaluación detallada de las clavas Henrys Pirouette (218 g, 52 cm, alma de fresno): equilibrio de giro, mango envuelto, durabilidad y rivales PX3.",
    amazonBrandsModels: ["Henrys Pirouette", "Play PX3 Sirius", "Henrys Delphin"],
    uniqueVisualBrief: "Three balanced professional juggling clubs with wrapped silver handles and matte white bodies laid neatly across a warm wooden rehearsal floor",
  },
  {
    flagshipImage: true,
    day1: true,
    cluster: "malabares-led-y-flow-arts",
    slug: "wes-peden-glow-0-pelotas-malabares-led",
    primaryKeyword: "wes peden glow 0 pelotas malabares led",
    secondaryKeywords: ["fun in motion glow.0 opiniones", "pelotas led usb 11 modos", "pelotas malabares estroboscopicas"],
    title: "Wes Peden Glow.0 LED: Análisis de las Pelotas Luminosas USB",
    metaDescription: "Probamos las pelotas LED Wes Peden Glow.0 (110 g, 68 mm, 11 modos RGB USB): autonomía, efecto strobe en trazas nocturnas y comparativa con Speevers Glow.",
    amazonBrandsModels: ["Fun in Motion Wes Peden Glow.0", "Speevers Glow LED", "Play Sil-X LED"],
    uniqueVisualBrief: "Three glowing translucent LED juggling spheres displaying vivid crimson, electric blue, and amber light against textured dark charcoal slate at dusk",
  },

  // === 12 EXTRA DAY-1 INDEXED SINGLE-PRODUCT (no image, so each cluster has exactly 4 TX on Day 1!) ===
  // Cluster 1 already has 2 top-ranking + 1 flagship = 3 TX -> needs 1 more TX Day-1
  {
    day1: true,
    cluster: "pelotas-de-malabares",
    slug: "higgins-brothers-pro-130g-pelotas-malabares",
    primaryKeyword: "higgins brothers pelotas malabares",
    secondaryKeywords: ["higgins brothers 130g opiniones", "beanbag canadiense poliuretano", "pelotas sin rebote"],
    title: "Higgins Brothers Pro 130 g: Análisis y Opiniones en Amazon",
    metaDescription: "Review a fondo de las pelotas Higgins Brothers Pro 130 g (66 mm, 4 paneles): tacto cosido a mano, durabilidad en suelo duro y alternativas reales.",
    amazonBrandsModels: ["Higgins Brothers Pro 130g", "Zeekio Taylor Tries", "Play MMX 67mm"],
  },
  // Cluster 2 already has 2 top-ranking + 1 flagship = 3 TX -> needs 1 more TX Day-1
  {
    day1: true,
    cluster: "diabolos",
    slug: "sundia-shining-triple-bearing-diabolo",
    primaryKeyword: "sundia shining triple bearing",
    secondaryKeywords: ["diabolo sundia shining opiniones", "sundia triple rodamiento peso", "diabolo competicion vertax"],
    title: "Sundia Shining Triple Bearing: Análisis del Diábolo Pro",
    metaDescription: "Todo sobre el Sundia Shining con triple rodamiento (258 g, 128 mm): estabilidad en Vertax, silencio del eje y comparativa con Cyclone Quartz V2.",
    amazonBrandsModels: ["Sundia Shining Triple Bearing", "Juggle Dream Cyclone Quartz V2", "Henrys Circus Free"],
  },
  // Cluster 3 already has 2 top-ranking + 1 flagship = 3 TX -> needs 1 more TX Day-1
  {
    day1: true,
    cluster: "clavas-y-mazas",
    slug: "play-px3-sirius-clavas-malabares",
    primaryKeyword: "play px3 sirius clavas malabares",
    secondaryKeywords: ["play juggling px3 sirius", "clavas alma plastica flexible", "clavas passing px3"],
    title: "Play PX3 Sirius: Análisis, Especificaciones y Opiniones",
    metaDescription: "Analizamos las clavas modulares Play PX3 Sirius (225 g, 52 cm): alma flexible irrompible, giro lento ideal para passing y duelo ante Henrys Pirouette.",
    amazonBrandsModels: ["Play PX3 Sirius", "Henrys Pirouette", "Play PX3 Quantum"],
  },
  // Cluster 4 has 2 top-ranking -> needs 2 TX Day-1
  {
    day1: true,
    cluster: "aros-y-platos-chinos",
    slug: "henrys-aros-malabares-32cm",
    primaryKeyword: "henrys aros malabares 32 cm",
    secondaryKeywords: ["henrys juggling rings opiniones", "aros malabares 110g bordes suaves", "aros circo alemanes"],
    title: "Henrys Aros de Malabares 32,5 cm: Análisis y Opiniones",
    metaDescription: "Review técnica de los aros Henrys de 32,5 cm y 110 g: rigidez del polipropileno, confort en el pulgar y comparativa frente a Play y Zeekio Rings.",
    amazonBrandsModels: ["Henrys Juggling Rings 32.5cm", "Play Juggling Rings 32cm", "Zeekio Classic Rings"],
  },
  {
    day1: true,
    cluster: "aros-y-platos-chinos",
    slug: "juggle-dream-plato-chino-varilla",
    primaryKeyword: "juggle dream plato chino malabares",
    secondaryKeywords: ["spinning plate juggle dream", "plato chino varilla madera", "plato equilibrio iniciacion"],
    title: "Juggle Dream Plato Chino + Varilla: Análisis y Opiniones",
    metaDescription: "Probamos el plato chino Juggle Dream de 25 cm con varilla de madera: rebaje central para arranque fácil, flexibilidad ante caídas y rivales.",
    amazonBrandsModels: ["Juggle Dream Spinning Plate", "Henrys Spinning Plate", "Play Spinning Plate"],
  },
  // Cluster 5 already has 2 top-ranking + 1 flagship = 3 TX -> needs 1 TX Day-1
  {
    day1: true,
    cluster: "malabares-led-y-flow-arts",
    slug: "ultrapoi-orbpoi-cariocas-led",
    primaryKeyword: "ultrapoi orbpoi led poi",
    secondaryKeywords: ["cariocas led contact poi", "ultrapoi orbpoi opiniones", "poi silicona usb-c"],
    title: "UltraPoi OrbPoi LED: Análisis de las Cariocas de Contacto",
    metaDescription: "Análisis completo de las cariocas LED UltraPoi OrbPoi: esferas de silicona de 95 mm, pomos luminosos USB, inercia para lanzamientos y alternativas.",
    amazonBrandsModels: ["UltraPoi OrbPoi", "Flowtoys Podpoi v2", "Fun in Motion Spinballs LED Poi"],
  },
  // Cluster 6 has 2 top-ranking -> needs 2 TX Day-1
  {
    day1: true,
    cluster: "flower-sticks-y-kendama",
    slug: "juggle-dream-neo-flower-stick",
    primaryKeyword: "juggle dream neo flower stick",
    secondaryKeywords: ["baston flor silicona uv", "juggle dream flower stick opiniones", "baquetas silicona"],
    title: "Juggle Dream Neo Flower Stick UV: Análisis y Opiniones",
    metaDescription: "Reseña del Juggle Dream Neo Flower Stick (65 cm, fibra de vidrio y silicona adherente): agarre real, velocidad de giro y comparativa frente a Play Bravo.",
    amazonBrandsModels: ["Juggle Dream Neo Flower Stick", "Play Bravo Flower Stick", "Henrys Flower Stick"],
  },
  {
    day1: true,
    cluster: "flower-sticks-y-kendama",
    slug: "sweets-kendamas-starter-radar",
    primaryKeyword: "sweets kendamas prime radar",
    secondaryKeywords: ["sweets kendamas starter opiniones", "kendama sticky clear tracking", "kendama madera haya"],
    title: "Sweets Kendamas Starter & Radar: Análisis y Opiniones",
    metaDescription: "Análisis del Sweets Kendamas Starter / Prime Radar: copas ampliadas Boost, pintura Sticky Clear, punto de seguimiento visual y duelo frente a Krom Pop.",
    amazonBrandsModels: ["Sweets Kendamas Prime Radar", "Krom Kendama Pop", "Kendama USA Kaizen"],
  },
  // Cluster 7 has 2 top-ranking -> needs 2 TX Day-1
  {
    day1: true,
    cluster: "equilibrio-circense",
    slug: "qu-ax-luxus-20-monociclo",
    primaryKeyword: "qu-ax luxus 20 monociclo",
    secondaryKeywords: ["monociclo qu-ax luxus opiniones", "monociclo 20 pulgadas freestyle", "qu-ax cubierta blanca"],
    title: "QU-AX Luxus 20\": Análisis del Monociclo de Referencia",
    metaDescription: "Evaluamos el monociclo QU-AX Luxus de 20 pulgadas: horquilla flat-crown, llanta de aluminio de 36 radios, sillín ergonómico y rivales en Amazon.",
    amazonBrandsModels: ["QU-AX Luxus 20", "OnlyOne 20", "Relaxdays Monociclo"],
  },
  {
    day1: true,
    cluster: "equilibrio-circense",
    slug: "gibbon-classicline-15m-slackline",
    primaryKeyword: "gibbon classicline 15m slackline",
    secondaryKeywords: ["slackline gibbon classicline opiniones", "cinta equilibrio 50mm parques", "gibbon treewear"],
    title: "Gibbon ClassicLine 15 m: Análisis del Slackline de Iniciación",
    metaDescription: "Análisis técnico de la cinta Gibbon ClassicLine de 15 metros (50 mm ancho, carraca TÜV): tensión, estabilidad para principiantes y comparativa con JibLine.",
    amazonBrandsModels: ["Gibbon ClassicLine 15m", "Gibbon JibLine", "ZenMonkey Slackline Kit"],
  },
  // Cluster 8 has 2 top-ranking -> needs 2 TX Day-1
  {
    day1: true,
    cluster: "accesorios-y-manipulacion",
    slug: "juggle-dream-panuelos-malabares-60cm",
    primaryKeyword: "juggle dream panuelos malabares",
    secondaryKeywords: ["panuelos malabares 60x60 cm", "panuelos tul caida lenta", "panuelos malabares ninos"],
    title: "Juggle Dream Pañuelos de Malabares 60×60 cm: Análisis",
    metaDescription: "Reseña de los pañuelos de malabares Juggle Dream 60×60 cm: velocidad de caída, resistencia del dobladillo y uso en escuelas, niños y terapia.",
    amazonBrandsModels: ["Juggle Dream Juggling Scarves 60cm", "Zeekio Juggling Scarves", "Play Juggling Scarves"],
  },
  {
    day1: true,
    cluster: "accesorios-y-manipulacion",
    slug: "zeekio-pro-juggling-kit-completo",
    primaryKeyword: "zeekio pro juggling kit",
    secondaryKeywords: ["kit profesional malabares zeekio", "set completo pelotas clavas aros diabolo", "zeekio bolsa transporte"],
    title: "Zeekio Professional Juggling Kit: Análisis del Pack Completo",
    metaDescription: "Evaluamos el Zeekio Professional Juggling Kit: pelotas Galaxy, clavas Pegasus, aros Classic, diábolo Master Spin y bolsa de transporte todo en uno.",
    amazonBrandsModels: ["Zeekio Pro Juggling Kit", "Zeekio Galaxy 12-Panel", "Zeekio Pegasus"],
  },

  // === 48 VAULT SINGLE-PRODUCT (no image, seoStatus="vault") ===
  // Cluster 1 remaining (9 more -> total 12 single-product in C1)
  {
    cluster: "pelotas-de-malabares",
    slug: "zeekio-galaxy-leather-pelotas-malabares",
    primaryKeyword: "zeekio galaxy pelotas malabares",
    secondaryKeywords: ["pelotas cuero 12 paneles mijo", "zeekio galaxy 130g", "pelotas profesionales cuero"],
    title: "Zeekio Galaxy 12 Paneles: Análisis de las Pelotas de Cuero",
    metaDescription: "Reseña de las Zeekio Galaxy de cuero natural cosido a mano (130 g, 67 mm): periodo de doma, tacto profesional y rivales directos en Amazon.",
    amazonBrandsModels: ["Zeekio Galaxy 12-Panel", "Higgins Brothers Pro 130g", "Speevers Xballs"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "zeekio-lunar-pelotas-malabares",
    primaryKeyword: "zeekio lunar pelotas malabares",
    secondaryKeywords: ["zeekio lunar 6 paneles", "pelotas antideslizantes mijo", "zeekio lunar peso"],
    title: "Zeekio Lunar: Análisis de las Pelotas de 6 Paneles y Agarre",
    metaDescription: "Analizamos las pelotas Zeekio Lunar (125 g, 6 paneles reflectantes): visibilidad en exterior, suavidad del relleno de mijo y comparativa con Taylor Tries.",
    amazonBrandsModels: ["Zeekio Lunar", "Zeekio Taylor Tries", "Speevers Xballs"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "speevers-xballs-pelotas-malabares",
    primaryKeyword: "speevers xballs pelotas malabares",
    secondaryKeywords: ["speevers xballs opiniones", "pelotas impermeables malabares", "pelotas 120g 63mm"],
    title: "Speevers Xballs: Análisis de las Pelotas Impermeables en Amazon",
    metaDescription: "Review completa de las Speevers Xballs (120 g, 63 mm): tejido resistente al agua y abrasión, caída sin rebote y comparativa contra Zeekio.",
    amazonBrandsModels: ["Speevers Xballs", "Zeekio Taylor Tries", "Higgins Brothers Pro 130g"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "play-mmx-67mm-pelotas-malabares",
    primaryKeyword: "play mmx 67mm pelotas malabares",
    secondaryKeywords: ["play juggling mmx opiniones", "pelotas hibridas pvc mijo", "mmx 62 vs 67 vs 70"],
    title: "Play MMX 67 mm: Análisis de la Pelota Híbrida Lavable",
    metaDescription: "Evaluación técnica de la Play MMX 67 mm (135 g): carcasa blanda de PVC lavable con relleno de mijo, visibilidad escénica y comparativa con Sil-X.",
    amazonBrandsModels: ["Play MMX 67mm", "Play Sil-X 75mm", "Higgins Brothers Pro 130g"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "play-sil-x-75mm-pelotas-malabares",
    primaryKeyword: "play sil-x 75mm pelotas malabares",
    secondaryKeywords: ["pelotas silicona liquida play", "sil-x 75mm 130g", "pelotas rusas escenario"],
    title: "Play Sil-X 75 mm: Análisis de la Pelota Rusa de Silicona Líquida",
    metaDescription: "Analizamos la Play Sil-X 75 mm (130 g, relleno 1/3 silicona líquida): centro de gravedad bajo, estabilidad en lanzamientos altos y trucos de pies.",
    amazonBrandsModels: ["Play Sil-X 75mm", "Play MMX 67mm", "Play Sil-X Implosion"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "play-sil-x-implosion-pelotas-malabares",
    primaryKeyword: "play sil-x implosion pelotas malabares",
    secondaryKeywords: ["sil-x implosion transparente", "pelotas rusas efecto visual", "play implosion 78mm"],
    title: "Play Sil-X Implosion: Análisis de las Bolas Translúcidas",
    metaDescription: "Review de las Play Sil-X Implosion con carcasa cristalina y silicona de color: efecto visual hipnótico en escenario y comportamiento frente a Sil-X.",
    amazonBrandsModels: ["Play Sil-X Implosion", "Play Sil-X 75mm", "Juggle Dream Contact Acrylic"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "juggle-dream-thud-pelotas-malabares",
    primaryKeyword: "juggle dream thud pelotas malabares",
    secondaryKeywords: ["pelotas thud 120g", "juggle dream beanbag 4 paneles", "pelotas economicas mijo"],
    title: "Juggle Dream Thud (120 g): Análisis de las Beanbags Clásicas",
    metaDescription: "Probamos las pelotas Juggle Dream Thud de 4 paneles (120 g): relación calidad-precio para iniciación, tacto blando y durabilidad en escuelas.",
    amazonBrandsModels: ["Juggle Dream Thud", "Juggle Dream Uglies", "Speevers Xballs"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "juggle-dream-uglies-pelotas-malabares",
    primaryKeyword: "juggle dream uglies pelotas malabares",
    secondaryKeywords: ["pelotas uglies 130g", "juggle dream 6 paneles", "beanbag resistente"],
    title: "Juggle Dream Uglies: Análisis de las Pelotas de 6 Paneles",
    metaDescription: "Análisis de las Juggle Dream Uglies (130 g, 6 paneles textiles reforzados): por qué destacan en tacto firme y agarre frente a las Thud básicas.",
    amazonBrandsModels: ["Juggle Dream Uglies", "Juggle Dream Thud", "Higgins Brothers Pro 130g"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "juggle-dream-pelota-acrilica-contacto",
    primaryKeyword: "juggle dream pelota acrilica contacto",
    secondaryKeywords: ["bola acrilica contact juggling", "esfera transparente 76mm 100mm", "pelota cristal malabares"],
    title: "Juggle Dream Esfera Acrílica de Contacto: Análisis 76 y 100 mm",
    metaDescription: "Reseña de la bola acrílica Juggle Dream para contact juggling: transparencia óptica, elección entre 76 mm (multibola) y 100 mm (una bola) y cuidados.",
    amazonBrandsModels: ["Juggle Dream Contact Acrylic", "Play Acrylic Contact Ball", "Zeekio Contact Ball"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "duncan-pelotas-malabares-iniciacion",
    primaryKeyword: "duncan pelotas de malabares",
    secondaryKeywords: ["set malabares duncan opiniones", "pelotas vinilo iniciacion ninos", "duncan juggling balls"],
    title: "Duncan Juggling Balls: Análisis del Set Económico de Inicio",
    metaDescription: "Evaluamos el set de 3 pelotas de malabares Duncan (105 g, vinilo lavable): pros, contras reales para niños y cuándo conviene dar el salto a mijo.",
    amazonBrandsModels: ["Duncan Juggling Balls", "Schildkröt Fun Sports Juggling Balls", "Speevers Xballs"],
  },

  // Cluster 2 remaining (9 more -> total 11 single-product in C2)
  {
    cluster: "diabolos",
    slug: "juggle-dream-jester-diabolo",
    primaryKeyword: "juggle dream jester diabolo",
    secondaryKeywords: ["diabolo jester eje fijo", "juggle dream jester bearing", "diabolo iniciacion palos madera"],
    title: "Juggle Dream Jester: Análisis del Diábolo Clásico de Inicio",
    metaDescription: "Review completa del Juggle Dream Jester (205 g, 100 mm): goma antiimpactos, elección entre eje fijo o rodamiento y comparativa con Cyclone Quartz.",
    amazonBrandsModels: ["Juggle Dream Jester", "Juggle Dream Cyclone Quartz V2", "Henrys Beach"],
  },
  {
    cluster: "diabolos",
    slug: "juggle-dream-hurricane-extreme-5-bearing",
    primaryKeyword: "juggle dream hurricane extreme diabolo",
    secondaryKeywords: ["diabolo 5 rodamientos", "hurricane extreme opiniones", "diabolo giro ultra largo"],
    title: "Juggle Dream Hurricane Extreme: Análisis del Diábolo 5 Rodamientos",
    metaDescription: "Analizamos el diábolo Juggle Dream Hurricane Extreme con eje de 5 rodamientos: aceleración, grinds de dedo largos y comparativa con Sundia Shining.",
    amazonBrandsModels: ["Juggle Dream Hurricane Extreme", "Juggle Dream Cyclone Quartz V2", "Sundia Shining Triple Bearing"],
  },
  {
    cluster: "diabolos",
    slug: "sundia-fly-diabolo-analisis",
    primaryKeyword: "sundia fly diabolo",
    secondaryKeywords: ["diabolo sundia fly opiniones", "sundia fly ligero", "diabolo 2 diabolos"],
    title: "Sundia Fly: Análisis del Diábolo Ligero para 2 y 3 Diábolos",
    metaDescription: "Reseña del Sundia Fly: menor fatiga en muñecas para rutinas rápidas de 2 diábolos, durabilidad de sus copas y diferencias frente al Sundia Shining.",
    amazonBrandsModels: ["Sundia Fly", "Sundia Shining Triple Bearing", "Sundia Magforce"],
  },
  {
    cluster: "diabolos",
    slug: "sundia-magforce-diabolo-analisis",
    primaryKeyword: "sundia magforce diabolo",
    secondaryKeywords: ["diabolo rodamiento magnetico", "sundia magforce nx", "diabolo competicion vertax"],
    title: "Sundia Magforce: Análisis del Diábolo de Alta Competición",
    metaDescription: "Análisis del Sundia Magforce: ingeniería de baja fricción, precisión absoluta en Vertax (diábolo vertical) y cuándo justifica su precio profesional.",
    amazonBrandsModels: ["Sundia Magforce", "Sundia Shining Triple Bearing", "Henrys Circus Free"],
  },
  {
    cluster: "diabolos",
    slug: "henrys-circus-free-diabolo",
    primaryKeyword: "henrys circus diabolo",
    secondaryKeywords: ["henrys circus free rodamientos", "diabolo aleman indestructible", "henrys circus 270g"],
    title: "Henrys Circus (Fijo y Free): Análisis del Estándar Alemán",
    metaDescription: "Evaluamos el mítico Henrys Circus (270 g, 130 mm): estabilidad inigualable en lanzamientos altos, elastómero irrompible y kit de conversión Free.",
    amazonBrandsModels: ["Henrys Circus Free", "Henrys Vision", "Sundia Shining Triple Bearing"],
  },
  {
    cluster: "diabolos",
    slug: "henrys-vision-diabolo-analisis",
    primaryKeyword: "henrys vision diabolo",
    secondaryKeywords: ["henrys vision free opiniones", "diabolo copas rueda skate", "henrys vision 240g"],
    title: "Henrys Vision (240 g): Análisis del Diábolo de Copas Translúcidas",
    metaDescription: "Reseña del Henrys Vision (130 mm, 240 g): copas semirrígidas translúcidas ideales para trucos de dedos, compatibilidad con kits LED y comparativa con Circus.",
    amazonBrandsModels: ["Henrys Vision", "Henrys Circus Free", "Juggle Dream Cyclone Quartz V2"],
  },
  {
    cluster: "diabolos",
    slug: "henrys-beach-diabolo-analisis",
    primaryKeyword: "henrys beach diabolo",
    secondaryKeywords: ["henrys beach free", "diabolo mediano goma", "henrys beach iniciacion"],
    title: "Henrys Beach: Análisis del Diábolo Mediano Todo Terreno",
    metaDescription: "Analizamos el Henrys Beach (120 mm): formato compacto y goma flexible para aprender sin desgaste en parque, colegios y niños a partir de 8 años.",
    amazonBrandsModels: ["Henrys Beach", "Juggle Dream Jester", "Henrys Circus Free"],
  },
  {
    cluster: "diabolos",
    slug: "mister-babache-finesse-diabolo",
    primaryKeyword: "mister babache finesse diabolo",
    secondaryKeywords: ["diabolo finesse evo", "mister babache suizo", "diabolo escuela circo"],
    title: "Mister Babache Finesse: Análisis del Diábolo Suizo de Escenario",
    metaDescription: "Review del Mister Babache Finesse: copas anchas muy estables, repuestos de eje intercambiables y por qué sigue vigente en escuelas europeas.",
    amazonBrandsModels: ["Mister Babache Finesse", "Henrys Circus Free", "Sundia Shining Triple Bearing"],
  },
  {
    cluster: "diabolos",
    slug: "zeekio-master-spin-diabolo",
    primaryKeyword: "zeekio master spin diabolo",
    secondaryKeywords: ["zeekio triple bearing diabolo", "diabolo policarbonato zeekio", "master spin opiniones"],
    title: "Zeekio Master Spin: Análisis del Diábolo Triple Rodamiento",
    metaDescription: "Probamos el Zeekio Master Spin de policarbonato transparente y triple rodamiento: potencia de inercia, resistencia a impactos y comparativa en Amazon.",
    amazonBrandsModels: ["Zeekio Master Spin", "Juggle Dream Cyclone Quartz V2", "Sundia Shining Triple Bearing"],
  },

  // Cluster 3 remaining (7 more -> total 9 single-product in C3)
  {
    cluster: "clavas-y-mazas",
    slug: "henrys-loop-clavas-malabares",
    primaryKeyword: "henrys loop clavas malabares",
    secondaryKeywords: ["henrys loop grip opiniones", "clavas mango blando pe", "henrys loop 210g"],
    title: "Henrys Loop Training (210 g): Análisis de las Clavas de Mango Blando",
    metaDescription: "Evaluación de las Henrys Loop (52 cm, 210 g): mango tubular de polietileno suave que amortigua capturas, alma de fresno y diferencia frente a Pirouette.",
    amazonBrandsModels: ["Henrys Loop", "Henrys Pirouette", "Play Prima One-Piece"],
  },
  {
    cluster: "clavas-y-mazas",
    slug: "henrys-delphin-clavas-malabares",
    primaryKeyword: "henrys delphin clavas malabares",
    secondaryKeywords: ["henrys delphin 206g", "clavas giro rapido henrys", "delphin 49cm vs 52cm"],
    title: "Henrys Delphin (206 g): Análisis de la Clava de Cuerpo Largo",
    metaDescription: "Reseña de las Henrys Delphin: cuerpo largo y mango corto preferido en escuelas de circo y malabares de números (4 y 5 mazas) por su giro ágil.",
    amazonBrandsModels: ["Henrys Delphin", "Henrys Pirouette", "Play PX3 Quantum"],
  },
  {
    cluster: "clavas-y-mazas",
    slug: "play-px3-quantum-clavas-malabares",
    primaryKeyword: "play px3 quantum clavas malabares",
    secondaryKeywords: ["play quantum giro rapido", "clavas cuerpo corto mango largo", "px3 quantum opiniones"],
    title: "Play PX3 Quantum: Análisis de las Clavas de Giro Rápido",
    metaDescription: "Analizamos las Play PX3 Quantum: cuerpo corto y mango largo para trucos técnicos veloces, lanzamientos corporales y diferencia real frente a Sirius.",
    amazonBrandsModels: ["Play PX3 Quantum", "Play PX3 Sirius", "Henrys Delphin"],
  },
  {
    cluster: "clavas-y-mazas",
    slug: "play-px4-fiberglass-clavas-malabares",
    primaryKeyword: "play px4 clavas malabares",
    secondaryKeywords: ["play px4 fibra vidrio", "clavas rigidas irrompibles", "px4 vs px3 play"],
    title: "Play PX4 Fibra de Vidrio: Análisis de las Clavas Rígidas Modulares",
    metaDescription: "Review técnica de las Play PX4 con alma rígida de fibra de vidrio: tacto seco similar a la madera sin riesgo de rotura y comparativa contra PX3.",
    amazonBrandsModels: ["Play PX4 Fiberglass", "Play PX3 Sirius", "Henrys Pirouette"],
  },
  {
    cluster: "clavas-y-mazas",
    slug: "play-prima-clavas-iniciacion",
    primaryKeyword: "play prima clavas malabares",
    secondaryKeywords: ["clavas una pieza play prima", "clavas irrompibles escuelas", "clavas baratas iniciacion"],
    title: "Play Prima One-Piece: Análisis de las Clavas Irrompibles de Inicio",
    metaDescription: "Probamos las Play Prima de una sola pieza (215 g, 50 cm): mango grueso amable para las manos, resistencia total en hormigón y precio accesible.",
    amazonBrandsModels: ["Play Prima One-Piece", "Henrys Loop", "Juggle Dream Air"],
  },
  {
    cluster: "clavas-y-mazas",
    slug: "juggle-dream-air-clavas-malabares",
    primaryKeyword: "juggle dream air clavas malabares",
    secondaryKeywords: ["clavas juggle dream air", "clavas mango suave economicas", "juggle dream reflex"],
    title: "Juggle Dream Air & Reflex: Análisis de Clavas Calidad-Precio",
    metaDescription: "Evaluamos las clavas Juggle Dream Air (mango blando de una pieza) y Reflex: equilibrio de vuelo, peso real y cómo compiten frente a Henrys Loop.",
    amazonBrandsModels: ["Juggle Dream Air", "Juggle Dream Reflex", "Henrys Loop"],
  },
  {
    cluster: "clavas-y-mazas",
    slug: "zeekio-pegasus-clavas-malabares",
    primaryKeyword: "zeekio pegasus clavas malabares",
    secondaryKeywords: ["zeekio pegasus club set", "clavas pvc blanco zeekio", "zeekio pegasus opiniones"],
    title: "Zeekio Pegasus Club Set: Análisis de las Clavas Multipieza",
    metaDescription: "Reseña del set de 3 clavas Zeekio Pegasus: cuerpo PVC resistente a rasguños, mango envuelto cómodo y comportamiento en lanzamientos de doble giro.",
    amazonBrandsModels: ["Zeekio Pegasus", "Henrys Pirouette", "Higgins Brothers Spirit"],
  },

  // Cluster 4 remaining (4 more -> total 6 single-product in C4)
  {
    cluster: "aros-y-platos-chinos",
    slug: "play-juggling-rings-aros-malabares",
    primaryKeyword: "play juggling rings aros malabares",
    secondaryKeywords: ["aros play 32cm 40cm", "aros malabares italianos", "play rings escenario"],
    title: "Play Juggling Rings (32 y 40 cm): Análisis y Opiniones",
    metaDescription: "Analizamos los aros Play Juggling en 32 cm y 40 cm: acabado suave, visibilidad en colores fluorescentes UV y estabilidad en passing grupal.",
    amazonBrandsModels: ["Play Juggling Rings 32cm", "Henrys Juggling Rings 32.5cm", "Zeekio Classic Rings"],
  },
  {
    cluster: "aros-y-platos-chinos",
    slug: "zeekio-classic-juggling-rings",
    primaryKeyword: "zeekio classic juggling rings",
    secondaryKeywords: ["aros zeekio 12.75 pulgadas", "aros malabares amazon.com", "zeekio rings durabilidad"],
    title: "Zeekio Classic Juggling Rings (32,4 cm): Análisis Técnico",
    metaDescription: "Evaluamos los aros Zeekio Classic de 12.75 pulgadas: polipropileno rígido resistente a deformaciones, peso calibrado y rivales directos en Amazon.",
    amazonBrandsModels: ["Zeekio Classic Rings", "Henrys Juggling Rings 32.5cm", "Play Juggling Rings 32cm"],
  },
  {
    cluster: "aros-y-platos-chinos",
    slug: "henrys-plato-chino-spinning-plate",
    primaryKeyword: "henrys plato chino malabares",
    secondaryKeywords: ["henrys spinning plate opiniones", "plato chino varilla desmontable", "plato equilibrio aleman"],
    title: "Henrys Spinning Plate: Análisis del Plato Chino Profesional",
    metaDescription: "Review del plato chino Henrys (25 cm): plástico técnico equilibrado, opciones de varilla de madera o dos piezas y rendimiento en lanzamientos altos.",
    amazonBrandsModels: ["Henrys Spinning Plate", "Juggle Dream Spinning Plate", "Play Spinning Plate"],
  },
  {
    cluster: "aros-y-platos-chinos",
    slug: "play-spinning-plate-plato-chino",
    primaryKeyword: "play spinning plate plato chino",
    secondaryKeywords: ["plato chino play juggling", "plato flexible ninos", "plato chino varilla fibra"],
    title: "Play Spinning Plate: Análisis del Plato Chino Flexible Italiano",
    metaDescription: "Analizamos el Play Spinning Plate: reborde flexible de larga vida útil, estabilidad al bloquear en la punta y comparativa con Juggle Dream y Henrys.",
    amazonBrandsModels: ["Play Spinning Plate", "Juggle Dream Spinning Plate", "Henrys Spinning Plate"],
  },

  // Cluster 5 remaining (6 more -> total 8 single-product in C5)
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "spinballs-led-poi-cariocas",
    primaryKeyword: "spinballs led poi",
    secondaryKeywords: ["fun in motion spinballs opiniones", "cariocas led iniciacion", "poi luminosos 22 modos"],
    title: "Fun in Motion Spinballs LED Poi: Análisis y Opiniones",
    metaDescription: "Probamos los Spinballs LED Poi: cabezales blandos antiimpacto, 22 modos de luz, longitud de correa regulable y comparativa con UltraPoi OrbPoi.",
    amazonBrandsModels: ["Fun in Motion Spinballs LED Poi", "UltraPoi OrbPoi", "Flowtoys Podpoi v2"],
  },
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "ultrapoi-helixpoi-cariocas-led",
    primaryKeyword: "ultrapoi helixpoi led",
    secondaryKeywords: ["helixpoi bastones led", "poi trazas rgb", "ultrapoi helixpoi opiniones"],
    title: "UltraPoi HelixPoi LED: Análisis de los Poi Luminosos de Barra",
    metaDescription: "Review de los UltraPoi HelixPoi: diseño alargado de alto brillo para trazas geométricas nocturnas, carga USB y diferencias frente a OrbPoi esféricos.",
    amazonBrandsModels: ["UltraPoi HelixPoi", "UltraPoi OrbPoi", "Fun in Motion Spinballs LED Poi"],
  },
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "flowtoys-podpoi-v2-analisis",
    primaryKeyword: "flowtoys podpoi v2",
    secondaryKeywords: ["podpoi v2 opiniones", "mejores poi led profesionales", "flowtoys capsule 2.0"],
    title: "Flowtoys Podpoi v2: Análisis de los Poi LED de Referencia Mundial",
    metaDescription: "Evaluación de los Flowtoys Podpoi v2 con cápsulas 2.0: carcasa de silicona ultra blanda, sincronización inalámbrica y por qué lideran el flow arts.",
    amazonBrandsModels: ["Flowtoys Podpoi v2", "UltraPoi OrbPoi", "Fun in Motion Spinballs LED Poi"],
  },
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "speevers-glow-pelotas-led-malabares",
    primaryKeyword: "speevers glow pelotas malabares led",
    secondaryKeywords: ["speevers led usb opiniones", "bolas luminosas malabares", "speevers glow vs wes peden"],
    title: "Speevers Glow LED: Análisis de las Pelotas Luminosas Recargables",
    metaDescription: "Reseña de las Speevers Glow LED: batería USB de larga duración, goma suave resistente a caídas y comparativa directa frente a Wes Peden Glow.0.",
    amazonBrandsModels: ["Speevers Glow LED", "Fun in Motion Wes Peden Glow.0", "Juggle Dream LED Glow Balls"],
  },
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "juggle-dream-led-clavas-luminosas",
    primaryKeyword: "juggle dream clavas malabares led",
    secondaryKeywords: ["mazas led recargables usb", "clavas luminosas espectaculo", "clavas led amazon"],
    title: "Juggle Dream Clavas LED: Análisis de Mazas Luminosas para Show",
    metaDescription: "Analizamos las clavas LED de Juggle Dream: peso real con batería integrada, visibilidad nocturna en escenario, modos de color y resistencia a golpes.",
    amazonBrandsModels: ["Juggle Dream LED Clubs", "Play Glow LED Clubs", "Fun in Motion Wes Peden Glow.0"],
  },
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "juggle-dream-tail-poi-cariocas-cola",
    primaryKeyword: "juggle dream cariocas con cola",
    secondaryKeywords: ["tail poi iniciacion", "cariocas de tela malabares", "scarf poi colores"],
    title: "Juggle Dream Tail Poi (Cariocas con Cola): Análisis de Inicio",
    metaDescription: "Review de las cariocas con cola de tela Juggle Dream: estela visual fluida para aprender 3-Beat Weave de día, peso equilibrado y cero golpes duros.",
    amazonBrandsModels: ["Juggle Dream Tail Poi", "Play Sock Poi", "Fun in Motion Spinballs LED Poi"],
  },

  // Cluster 6 remaining (6 more -> total 8 single-product in C6)
  {
    cluster: "flower-sticks-y-kendama",
    slug: "play-bravo-flower-stick-analisis",
    primaryKeyword: "play bravo flower stick",
    secondaryKeywords: ["baston flor play juggling", "play bravo silicona", "flower stick profesional"],
    title: "Play Bravo Flower Stick: Análisis del Bastón Flor Profesional",
    metaDescription: "Evaluación técnica del Play Bravo Flower Stick: flecos de caucho EPDM de gran peso, agarre progresivo en silicona y duelo ante Juggle Dream Neo.",
    amazonBrandsModels: ["Play Bravo Flower Stick", "Juggle Dream Neo Flower Stick", "Henrys Flower Stick"],
  },
  {
    cluster: "flower-sticks-y-kendama",
    slug: "zeekio-flower-stick-set-analisis",
    primaryKeyword: "zeekio flower stick set",
    secondaryKeywords: ["zeekio devil stick opiniones", "baston malabares zeekio", "flower stick iniciacion"],
    title: "Zeekio Flower Stick Set: Análisis y Opiniones en Amazon",
    metaDescription: "Probamos el set Zeekio Flower Stick con baquetas de control: balance de extremos, resistencia al uso en parque y relación calidad-precio.",
    amazonBrandsModels: ["Zeekio Flower Stick", "Juggle Dream Neo Flower Stick", "Play Bravo Flower Stick"],
  },
  {
    cluster: "flower-sticks-y-kendama",
    slug: "krom-kendama-pop-analisis",
    primaryKeyword: "krom kendama pop",
    secondaryKeywords: ["krom pop opiniones", "kendama madera goma mate", "krom pop vs sweets"],
    title: "Krom Kendama Pop: Análisis del Kendama Danés Más Vendido",
    metaDescription: "Reseña completa del Krom Pop de madera de haya grado A: copa ampliada, pintura de goma adherente para Lunar y comparativa frente a Sweets Radar.",
    amazonBrandsModels: ["Krom Kendama Pop", "Sweets Kendamas Prime Radar", "Kendama USA Kaizen"],
  },
  {
    cluster: "flower-sticks-y-kendama",
    slug: "kendama-usa-kaizen-analisis",
    primaryKeyword: "kendama usa kaizen",
    secondaryKeywords: ["kendama usa opiniones", "kaizen silk vs half split", "kendama profesional madera"],
    title: "Kendama USA Kaizen: Análisis Técnico y Opiniones en Amazon",
    metaDescription: "Evaluamos el Kendama USA Kaizen: diseño tradicional de 3 piezas, acabados Silk y Half Split para seguimiento visual y rendimiento en combos.",
    amazonBrandsModels: ["Kendama USA Kaizen", "Sweets Kendamas Prime Radar", "Krom Kendama Pop"],
  },
  {
    cluster: "flower-sticks-y-kendama",
    slug: "henrys-lizard-yoyo-analisis",
    primaryKeyword: "henrys lizard yoyo",
    secondaryKeywords: ["yoyo henrys axys", "yoyo goma principiantes", "yoyo circo aleman"],
    title: "Henrys Lizard Yo-Yo: Análisis del Yo-Yo Modular Alemán",
    metaDescription: "Review del Henrys Lizard con sistema de eje AXYS y bordes de goma protectores: ideal para aprender Sleeper, looping básico y trucos clásicos.",
    amazonBrandsModels: ["Henrys Lizard Yo-Yo", "Duncan Butterfly XT", "Duncan Imperial"],
  },
  {
    cluster: "flower-sticks-y-kendama",
    slug: "duncan-butterfly-xt-yoyo-analisis",
    primaryKeyword: "duncan butterfly xt yoyo",
    secondaryKeywords: ["yoyo rodamiento bolas duncan", "duncan butterfly xt opiniones", "yoyo trucos cuerda"],
    title: "Duncan Butterfly XT: Análisis del Yo-Yo Económico con Rodamiento",
    metaDescription: "Probamos el Duncan Butterfly XT con rodamiento de bolas y forma mariposa: tiempo de giro, facilidad para aterrizar en la cuerda y alternativas.",
    amazonBrandsModels: ["Duncan Butterfly XT", "Henrys Lizard Yo-Yo", "Duncan Imperial"],
  },

  // Cluster 7 remaining (4 more -> total 6 single-product in C7)
  {
    cluster: "equilibrio-circense",
    slug: "onlyone-monociclo-20-analisis",
    primaryKeyword: "onlyone monociclo 20",
    secondaryKeywords: ["monociclo onlyone opiniones", "monociclo barato calidad", "onlyone 16 vs 20"],
    title: "OnlyOne Monociclo (16\" y 20\"): Análisis Calidad-Precio",
    metaDescription: "Reseña del monociclo OnlyOne (fabricado por QU-AX): resistencia del cuadro, ajuste de tija y diferencias reales frente al QU-AX Luxus.",
    amazonBrandsModels: ["OnlyOne 20", "QU-AX Luxus 20", "Relaxdays Monociclo"],
  },
  {
    cluster: "equilibrio-circense",
    slug: "indo-board-original-rola-bola",
    primaryKeyword: "indo board original tabla equilibrio",
    secondaryKeywords: ["indo board rola bola circo", "tabla equilibrio rodillo opiniones", "entrenar core malabares"],
    title: "Indo Board Original: Análisis como Rola Bola de Equilibrio",
    metaDescription: "Analizamos la Indo Board Original (tabla 76×45 cm + rodillo 16,5 cm): estabilidad del core, seguridad en suelo interior y uso malabareando encima.",
    amazonBrandsModels: ["Indo Board Original", "Juggle Dream Rola Bola", "Play Rola Bola"],
  },
  {
    cluster: "equilibrio-circense",
    slug: "juggle-dream-rola-bola-analisis",
    primaryKeyword: "juggle dream rola bola",
    secondaryKeywords: ["rola bola circo madera", "tabla equilibrio topes seguridad", "rola bola malabares"],
    title: "Juggle Dream Rola Bola: Análisis de la Tabla de Circo Clásica",
    metaDescription: "Evaluamos la Rola Bola de Juggle Dream: superficie antideslizante, topes inferiores de seguridad, diámetro del rodillo y comparativa con Indo Board.",
    amazonBrandsModels: ["Juggle Dream Rola Bola", "Indo Board Original", "Play Rola Bola"],
  },
  {
    cluster: "equilibrio-circense",
    slug: "gibbon-jibline-trickline-slackline",
    primaryKeyword: "gibbon jibline slackline",
    secondaryKeywords: ["slackline trickline saltos", "gibbon jibline 15m opiniones", "jibline vs classicline"],
    title: "Gibbon JibLine (15 m): Análisis del Slackline Dinámico Trickline",
    metaDescription: "Reseña técnica de la Gibbon JibLine con impresión antideslizante: rebote elástico para saltos y giros y en qué se diferencia de la ClassicLine.",
    amazonBrandsModels: ["Gibbon JibLine", "Gibbon ClassicLine 15m", "ZenMonkey Slackline Kit"],
  },

  // Cluster 8 remaining (2 more -> total 4 single-product in C8)
  {
    cluster: "accesorios-y-manipulacion",
    slug: "henrys-cigar-boxes-cajas-manipulacion",
    primaryKeyword: "henrys cigar boxes cajas malabares",
    secondaryKeywords: ["cajas de puros malabares", "cigar boxes fieltro henrys", "manipulacion 3 cajas"],
    title: "Henrys Cigar Boxes: Análisis de las Cajas de Manipulación",
    metaDescription: "Review de las cajas de manipulación Henrys Cigar Boxes: peso equilibrado, bordes con cinta de agarre, resistencia a caídas y alternativas en Amazon.",
    amazonBrandsModels: ["Henrys Cigar Boxes", "Play Cigar Boxes", "Juggle Dream Cigar Boxes"],
  },
  {
    cluster: "accesorios-y-manipulacion",
    slug: "juggle-dream-sombrero-manipulacion-bombin",
    primaryKeyword: "juggle dream sombrero manipulacion malabares",
    secondaryKeywords: ["sombrero bombin malabares", "juggling hat 3 capas lana", "hat juggling amazon"],
    title: "Juggle Dream Sombrero de Manipulación Tricapa: Análisis",
    metaDescription: "Analizamos el bombín tricapa de lana pesada Juggle Dream para hat juggling: inercia de giro, rigidez del ala en tumbles y talla ideal.",
    amazonBrandsModels: ["Juggle Dream Manipulation Hat", "Nils Poll Manipulation Hat", "Play Manipulation Hat"],
  },
];

// 3) 32 PRODUCT-TYPE (4 per cluster — all vault, no image)
const PRODUCT_TYPES = [
  // C1
  {
    cluster: "pelotas-de-malabares",
    slug: "pelotas-beanbag-mijo-malabares",
    primaryKeyword: "pelotas beanbag mijo malabares",
    secondaryKeywords: ["bolas rellenas semillas", "pelotas que no botan", "beanbag 4 6 12 paneles"],
    title: "Pelotas Beanbag Rellenas de Mijo: Guía de Compra y Modelos",
    metaDescription: "Por qué las pelotas beanbag de mijo no rebotan al caer y cómo elegir entre 4, 6 o 12 paneles en Amazon (Zeekio, Higgins Brothers, Speevers y Juggle Dream).",
    amazonBrandsModels: ["Higgins Brothers Pro 130g", "Zeekio Taylor Tries", "Speevers Xballs", "Juggle Dream Uglies"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "pelotas-rusas-malabares-arena-silicona",
    primaryKeyword: "pelotas rusas de malabares",
    secondaryKeywords: ["bolas rusas silicona liquida", "pelotas rusas arena sal", "play sil-x malabares"],
    title: "Pelotas Rusas de Malabares: Arena vs Silicona Líquida",
    metaDescription: "Guía comercial de pelotas rusas calibradas en Amazon: física del relleno parcial, ventajas en lanzamientos altos y mejores modelos de Play y Zeekio.",
    amazonBrandsModels: ["Play Sil-X 75mm", "Play Sil-X Implosion", "Mister Babache Russian", "Zeekio Russian Balls"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "esferas-acrilicas-contact-juggling-guia",
    primaryKeyword: "bolas acrilicas contact juggling",
    secondaryKeywords: ["pelotas contacto cristal 76mm 100mm", "esfera acrilica transparente", "malabares de contacto comprar"],
    title: "Esferas Acrílicas de Contact Juggling: Cómo Elegir 76 a 100 mm",
    metaDescription: "Comparamos las mejores esferas acrílicas y de PVC para contact juggling en Amazon según diámetro, peso y si practicas con 1 o varias bolas.",
    amazonBrandsModels: ["Juggle Dream Contact Acrylic", "Play Acrylic Contact Ball", "Play Sil-X 100mm"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "pelotas-de-rebote-bounce-juggling",
    primaryKeyword: "pelotas de rebote malabares",
    secondaryKeywords: ["bounce juggling silicona", "bolas rebote 90 por ciento", "play g-force bounce"],
    title: "Pelotas de Rebote (Bounce Juggling): Silicona vs Caucho",
    metaDescription: "Guía de compra de pelotas de rebote de alto retorno (80–90%) en Amazon para malabares contra el suelo: silicona pura frente a goma económica.",
    amazonBrandsModels: ["Play G-Force Bounce", "Play Sil-X Bounce", "Henrys HiX Bounce", "Zeekio Bounce Balls"],
  },
  // C2
  {
    cluster: "diabolos",
    slug: "diabolos-de-eje-fijo-escuela-tecnica",
    primaryKeyword: "diabolos de eje fijo",
    secondaryKeywords: ["diabolo sin rodamientos", "diabolo tradicional circo", "henrys circus mister babache"],
    title: "Diábolos de Eje Fijo: Mejores Modelos para Escuela y Técnica",
    metaDescription: "Cuándo conviene comprar un diábolo de eje fijo frente a uno con rodamientos y cuáles son los mejores modelos de Henrys, Mister Babache y Juggle Dream.",
    amazonBrandsModels: ["Henrys Circus", "Henrys Beach", "Juggle Dream Jester", "Mister Babache Finesse"],
  },
  {
    cluster: "diabolos",
    slug: "diabolos-jumbo-vertax-multiples-diabolos",
    primaryKeyword: "diabolos grandes vertax 2 diabolos",
    secondaryKeywords: ["diabolo jumbo 130mm", "diabolo vertical excalibur", "sundia shining super cyclone"],
    title: "Diábolos Jumbo y Vertax: Mejores Modelos para 2 y 3 Diábolos",
    metaDescription: "Selección de diábolos grandes de alta estabilidad para estilo vertical (Vertax) y rutinas con 2 diábolos en Amazon: Sundia, Henrys y Juggle Dream.",
    amazonBrandsModels: ["Sundia Shining Triple Bearing", "Sundia Fly", "Juggle Dream Super Cyclone", "Henrys Circus Free"],
  },
  {
    cluster: "diabolos",
    slug: "palos-baquetas-diabolo-carbono-fibra-aluminio",
    primaryKeyword: "palos para diabolo carbono fibra aluminio",
    secondaryKeywords: ["baquetas diabolo fibra vidrio", "palos diabolo aluminio espuma", "henrys carbon handsticks"],
    title: "Palos para Diábolo: Carbono vs Fibra de Vidrio vs Aluminio",
    metaDescription: "Comparativa de baquetas para diábolo en Amazon: flexión, peso, agarre de espuma EVA y durabilidad de Henrys Carbon, Juggle Dream Superglass y aluminio.",
    amazonBrandsModels: ["Henrys Carbon Handsticks", "Juggle Dream Superglass Sticks", "Henrys Alu Sticks", "Play Fiberglass Sticks"],
  },
  {
    cluster: "diabolos",
    slug: "cuerdas-profesionales-para-diabolo-bobinas",
    primaryKeyword: "cuerda para diabolo profesional",
    secondaryKeywords: ["bobina hilo diabolo 25m 70m", "cuerda henrys amarilla", "hilo alta friccion diabolo"],
    title: "Cuerdas para Diábolo: Mejores Bobinas de Alta Fricción en Amazon",
    metaDescription: "Guía para elegir cuerda de diábolo de 1,3 a 1,8 mm (Henrys Pro String, Juggle Dream y Sundia): agarre en aceleración, durabilidad y metros por bobina.",
    amazonBrandsModels: ["Henrys Yellow Diabolo String", "Juggle Dream Pro Diabolo String", "Sundia Diabolo String"],
  },
  // C3
  {
    cluster: "clavas-y-mazas",
    slug: "clavas-una-pieza-irrompibles-principiantes",
    primaryKeyword: "clavas malabares una pieza principiantes",
    secondaryKeywords: ["clavas one piece irrompibles", "mazas baratas aprender", "play prima juggle dream air"],
    title: "Clavas de Una Pieza Irrompibles: Mejores Modelos para Empezar",
    metaDescription: "Comparamos las mejores clavas moldeadas de una pieza en Amazon para aprender sin romper material ni dañar dedos: Play Prima, Juggle Dream Air y Duncan.",
    amazonBrandsModels: ["Play Prima One-Piece", "Juggle Dream Air", "Duncan Juggling Clubs", "Mister Babache Prima"],
  },
  {
    cluster: "clavas-y-mazas",
    slug: "clavas-para-passing-parejas-grupos",
    primaryKeyword: "clavas para passing malabares",
    secondaryKeywords: ["mazas passing 6 clavas", "play px3 sirius henrys pirouette", "clavas giro lento estable"],
    title: "Clavas para Passing en Pareja y Grupo: Mejores Modelos en Amazon",
    metaDescription: "Qué características exige el passing de 6 y 9 clavas (peso, visibilidad y mango blando) y cuáles son los mejores sets de Play PX3 Sirius y Henrys.",
    amazonBrandsModels: ["Play PX3 Sirius", "Henrys Pirouette", "Henrys Loop", "Zeekio Pegasus"],
  },
  {
    cluster: "clavas-y-mazas",
    slug: "clavas-mango-envuelto-vs-mango-tubular",
    primaryKeyword: "clavas mango envuelto vs tubular",
    secondaryKeywords: ["clavas wrapped handle", "clavas mango liso pe", "henrys pirouette vs loop"],
    title: "Clavas de Mango Envuelto vs Tubular: Guía de Compra y Modelos",
    metaDescription: "Comparamos tacto, amortiguación y facilidad de reparación entre clavas de mango envuelto (Pirouette/PX3) y mango tubular blando (Loop/Delphin).",
    amazonBrandsModels: ["Henrys Pirouette", "Henrys Loop", "Play PX3 Sirius", "Henrys Delphin"],
  },
  {
    cluster: "clavas-y-mazas",
    slug: "clavas-cortas-rapidas-numeros-4-5-mazas",
    primaryKeyword: "clavas giro rapido 4 y 5 mazas",
    secondaryKeywords: ["clavas cortas numbers juggling", "play px3 quantum henrys delphin", "mazas ligeras"],
    title: "Clavas de Giro Rápido y Ligeras para 4 y 5 Mazas (Numbers)",
    metaDescription: "Mejores clavas de cuerpo corto o bajo peso (~205 g) para entrenar 4 y 5 mazas y trucos técnicos veloces: Play PX3 Quantum, PX3 Light y Henrys Delphin.",
    amazonBrandsModels: ["Play PX3 Quantum", "Henrys Delphin", "Play PX3 Light", "Juggle Dream Reflex"],
  },
  // C4
  {
    cluster: "aros-y-platos-chinos",
    slug: "aros-malabares-exterior-viento-huecos",
    primaryKeyword: "aros de malabares para exterior y viento",
    secondaryKeywords: ["aros huecos antiviento", "aros pesados exterior", "play hollow rings"],
    title: "Aros de Malabares para Exterior y Viento: Huecos vs Pesados",
    metaDescription: "Qué aros resisten mejor las rachas de viento en parques y plazas: comparativa de aros huecos (hollow) y aros gruesos de 32–40 cm disponibles en Amazon.",
    amazonBrandsModels: ["Play Hollow Rings", "Henrys Juggling Rings 32.5cm", "Play Juggling Rings 40cm", "Zeekio Classic Rings"],
  },
  {
    cluster: "aros-y-platos-chinos",
    slug: "aros-malabares-tamano-24-32-40-cm",
    primaryKeyword: "tamano aros de malabares 24 32 40 cm",
    secondaryKeywords: ["aros 24cm ninos", "aros 32cm estandar", "aros 40cm escenario"],
    title: "Aros de Malabares de 24, 32 y 40 cm: Qué Medida Comprar",
    metaDescription: "Guía práctica para elegir diámetro de aros según edad y objetivo: 24 cm junior, 32 cm polivalente y 40 cm para escenario y passing, con modelos en Amazon.",
    amazonBrandsModels: ["Mister Babache Rings Junior", "Henrys Juggling Rings 32.5cm", "Play Juggling Rings 40cm", "Juggle Dream Juggling Rings"],
  },
  {
    cluster: "aros-y-platos-chinos",
    slug: "platos-chinos-flexibles-ninos-colegios",
    primaryKeyword: "platos chinos flexibles para ninos",
    secondaryKeywords: ["pack platos chinos educacion fisica", "plato chino blando escuela", "set 6 platos chinos"],
    title: "Platos Chinos Flexibles para Niños y Colegios: Packs en Amazon",
    metaDescription: "Selección de platos chinos blandos y packs escolares irrompibles con varillas seguras para clases de Educación Física, talleres de circo y regalo.",
    amazonBrandsModels: ["Juggle Dream Spinning Plate", "Relaxdays Set Platos Chinos", "Play Spinning Plate", "Higgins Brothers Spinning Plate"],
  },
  {
    cluster: "aros-y-platos-chinos",
    slug: "varillas-madera-vs-fibra-plato-chino",
    primaryKeyword: "varillas para plato chino madera fibra",
    secondaryKeywords: ["palos repuesto plato chino", "varilla dos piezas desmontable", "varilla aluminio plato chino"],
    title: "Varillas para Plato Chino: Madera vs Fibra Desmontable",
    metaDescription: "Cómo influye la varilla en la fricción y velocidad de giro del plato chino y cuáles son los mejores recambios de madera, plástico y fibra en Amazon.",
    amazonBrandsModels: ["Henrys Spinning Plate Stick", "Juggle Dream 2-Piece Stick", "Play Spinning Plate Stick"],
  },
  // C5
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "cariocas-tela-sock-poi-entrenamiento",
    primaryKeyword: "sock poi cariocas de tela",
    secondaryKeywords: ["poi de calcetin elastico", "cariocas entrenamiento sin golpes", "play sock poi"],
    title: "Sock Poi y Cariocas de Tela: Mejores Modelos para Entrenar",
    metaDescription: "Por qué los sock poi de tela elástica con peso intercambiable son ideales para aprender planos, flores e híbridos sin golpes duros. Mejores opciones en Amazon.",
    amazonBrandsModels: ["Play Sock Poi", "Juggle Dream Tail Poi", "Home of Poi Sock Poi", "Zeekio Poi"],
  },
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "contact-poi-esfera-80mm-90mm-guia",
    primaryKeyword: "contact poi 80mm 90mm",
    secondaryKeywords: ["poi de contacto silicona", "poi lanzamientos pomos", "play contact poi ultrapoi"],
    title: "Contact Poi (80–90 mm): Guía de Compra y Mejores Modelos",
    metaDescription: "Todo sobre el Contact Poi con esfera pesada y pomo de silicona para paradas, rodamientos y lanzamientos: Play Contact Poi y UltraPoi OrbPoi.",
    amazonBrandsModels: ["UltraPoi OrbPoi", "Play Contact Poi 90mm", "Flowtoys Podpoi v2"],
  },
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "kits-luces-led-universales-para-diabolos",
    primaryKeyword: "kit luces led para diabolo",
    secondaryKeywords: ["luces led diabolo henrys sundia", "diabolo luminoso noche", "kit led recargable diabolo"],
    title: "Kits de Luces LED para Diábolos: Compatibilidad y Modelos",
    metaDescription: "Convierte tu diábolo en un espectáculo nocturno: compatibilidad de kits LED de Juggle Dream, Henrys y Sundia, peso añadido y autonomía real.",
    amazonBrandsModels: ["Juggle Dream LED Diabolo Kit", "Henrys LED Diabolo Kit", "Sundia LED Kit"],
  },
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "hula-hoops-polypro-malabares-hoop-dance",
    primaryKeyword: "hula hoop polypro malabares hoop dance",
    secondaryKeywords: ["aro hoop dance adulto", "hula hoop desmontable viaje", "hula hoop led"],
    title: "Hula Hoops Polypro y Hoop Dance: Guía de Diámetros y Modelos",
    metaDescription: "Diferencias entre aros fitness con peso y hula hoops ligeros de HDPE/Polypro para hoop dance, aislaciones y manipulación disponibles en Amazon.",
    amazonBrandsModels: ["Play Polypro Hoop", "Juggle Dream Travel Hoop", "SpinFX Hoop Dance"],
  },
  // C6
  {
    cluster: "flower-sticks-y-kendama",
    slug: "devil-sticks-conicos-clasicos-sin-flecos",
    primaryKeyword: "devil stick conico clasico",
    secondaryKeywords: ["palo del diablo sin flecos", "devil stick madera rapido", "henrys devil stick"],
    title: "Devil Sticks Cónicos sin Flecos: Mejores Modelos Rápidos",
    metaDescription: "Para quienes buscan velocidad pura y respuesta directa: análisis de los mejores devil sticks clásicos sin flecos de Henrys, Higgins Brothers y Juggle Dream.",
    amazonBrandsModels: ["Henrys Devil Stick", "Higgins Brothers Devil Stick", "Juggle Dream Pro Devil Stick"],
  },
  {
    cluster: "flower-sticks-y-kendama",
    slug: "flower-sticks-reactivos-luz-uv-escenario",
    primaryKeyword: "flower stick luz uv luminoso",
    secondaryKeywords: ["baston flor fluorescente", "flower stick espectaculo noche", "juggle dream neo uv"],
    title: "Flower Sticks Reactivos a Luz UV y LED para Espectáculos",
    metaDescription: "Selección de bastones flor con silicona fluorescente UV y extremos iluminados para festivales y shows nocturnos en Amazon.",
    amazonBrandsModels: ["Juggle Dream Neo Flower Stick", "Play Bravo UV Flower Stick", "Bravo LED Flower Stick"],
  },
  {
    cluster: "flower-sticks-y-kendama",
    slug: "kendamas-pintura-sticky-vs-matte-cushion",
    primaryKeyword: "kendama pintura sticky vs matte",
    secondaryKeywords: ["mejor acabado tama kendama", "kendama para lighthouse lunar", "sweets sticky krom rubber"],
    title: "Kendamas con Pintura Sticky vs Goma Mate: Cuál Comprar",
    metaDescription: "Cómo afecta el recubrimiento de la tama (Sticky Clear, goma mate o silk) a trucos de equilibrio como Lighthouse y Lunar, con modelos top en Amazon.",
    amazonBrandsModels: ["Sweets Kendamas Prime Radar", "Krom Kendama Pop", "Kendama USA Kaizen"],
  },
  {
    cluster: "flower-sticks-y-kendama",
    slug: "yoyos-responsivos-trucos-circenses-clasicos",
    primaryKeyword: "yoyo responsivo principiantes trucos",
    secondaryKeywords: ["yoyo clasico vuelve solo", "yoyo looping 2a", "henrys lizard duncan imperial"],
    title: "Yo-Yos Responsivos para Principiantes y Trucos Clásicos",
    metaDescription: "Guía de compra de yo-yos responsivos en Amazon que regresan a la mano con un tirón: Henrys Lizard, Duncan Butterfly XT e Imperial.",
    amazonBrandsModels: ["Henrys Lizard Yo-Yo", "Duncan Butterfly XT", "Duncan Imperial"],
  },
  // C7
  {
    cluster: "equilibrio-circense",
    slug: "monociclos-16-pulgadas-ninos",
    primaryKeyword: "monociclo 16 pulgadas ninos",
    secondaryKeywords: ["primer monociclo infantil", "monociclo 6 a 9 anos", "onlyone 16 qu-ax 16"],
    title: "Monociclos de 16 Pulgadas para Niños: Guía y Mejores Modelos",
    metaDescription: "Qué estatura y largo de pierna necesita un monociclo de 16\" y cuáles son los modelos más seguros y regulables en Amazon (OnlyOne y QU-AX).",
    amazonBrandsModels: ["OnlyOne 16", "QU-AX Luxus 16", "Relaxdays Monociclo 16"],
  },
  {
    cluster: "equilibrio-circense",
    slug: "monociclos-24-pulgadas-paseo-calle",
    primaryKeyword: "monociclo 24 pulgadas adultos",
    secondaryKeywords: ["monociclo paseo urbano", "qu-ax luxus 24", "monociclo distancias largas"],
    title: "Monociclos de 24 Pulgadas para Paseo y Calle: Mejores Modelos",
    metaDescription: "Comparamos los mejores monociclos de 24 pulgadas para rodar más rápido en calle y parques sin perder control: QU-AX Luxus 24\" y OnlyOne 24\".",
    amazonBrandsModels: ["QU-AX Luxus 24", "OnlyOne 24", "QU-AX Muni 24"],
  },
  {
    cluster: "equilibrio-circense",
    slug: "monociclos-muni-todoterreno-freestyle",
    primaryKeyword: "monociclo todoterreno muni",
    secondaryKeywords: ["monociclo montana rueda ancha", "qu-ax muni", "monociclo eje isis reforzado"],
    title: "Monociclos Muni Todoterreno y Freestyle: Guía Técnica",
    metaDescription: "Ejes ISIS reforzados, cubiertas con taco y frenos de disco: cuándo merece la pena un monociclo todoterreno Muni y qué modelos elegir en Amazon.",
    amazonBrandsModels: ["QU-AX Muni", "QU-AX Profi", "QU-AX Luxus 20"],
  },
  {
    cluster: "equilibrio-circense",
    slug: "slacklines-protector-arbol-carraca-doble",
    primaryKeyword: "slackline kit completo protector arbol",
    secondaryKeywords: ["slackline parques treewear", "slackline principiantes linea ayuda", "gibbon zenmonkey"],
    title: "Slacklines con Protector de Árbol y Línea de Ayuda en Amazon",
    metaDescription: "Los kits de slackline más completos y respetuosos con los árboles de parques urbanos: Gibbon ClassicLine, ZenMonkey y Trailblaze con línea superior.",
    amazonBrandsModels: ["Gibbon ClassicLine 15m", "ZenMonkey Slackline Kit", "Trailblaze Slackline Kit"],
  },
  // C8
  {
    cluster: "accesorios-y-manipulacion",
    slug: "panuelos-sensoriales-educacion-fisica-psicomotricidad",
    primaryKeyword: "panuelos sensoriales educacion fisica",
    secondaryKeywords: ["pack 12 panuelos malabares", "panuelos terapia ocupacional", "psicomotricidad infantil tul"],
    title: "Pañuelos Sensoriales de Tul para Educación Física y Terapia",
    metaDescription: "Packs de 12 y 24 pañuelos de caída lenta lavables para colegios, escuelas de circo infantil y rehabilitación motriz disponibles en Amazon.",
    amazonBrandsModels: ["Juggle Dream Juggling Scarves 60cm", "Zeekio Juggling Scarves", "Play Juggling Scarves"],
  },
  {
    cluster: "accesorios-y-manipulacion",
    slug: "cajas-de-puros-cigar-boxes-manipulacion",
    primaryKeyword: "cajas de puros cigar boxes malabares",
    secondaryKeywords: ["comprar cigar boxes circo", "cajas manipulacion espuma madera", "henrys play cigar boxes"],
    title: "Cajas de Puros (Cigar Boxes) de Malabares: Madera vs Espuma",
    metaDescription: "Guía para elegir tus primeras 3 cajas de manipulación en Amazon: modelos con bordes de goma EVA silenciosos frente a cajas clásicas con fieltro.",
    amazonBrandsModels: ["Henrys Cigar Boxes", "Play Cigar Boxes", "Juggle Dream Cigar Boxes"],
  },
  {
    cluster: "accesorios-y-manipulacion",
    slug: "sombreros-pesados-manipulacion-hat-juggling",
    primaryKeyword: "sombrero de manipulacion malabares",
    secondaryKeywords: ["sombrero bombin malabarista", "hat juggling lana pesada", "nils poll juggle dream hat"],
    title: "Sombreros Pesados de Manipulación (Hat Juggling): Guía de Tallas",
    metaDescription: "Por qué un sombrero normal no sirve para hacer tumbles y cómo elegir un bombín tricapa de lana pesada (300–360 g) de Juggle Dream o Nils Poll.",
    amazonBrandsModels: ["Juggle Dream Manipulation Hat", "Nils Poll Manipulation Hat", "Play Manipulation Hat"],
  },
  {
    cluster: "accesorios-y-manipulacion",
    slug: "footbags-hacky-sacks-paneles-cosidos",
    primaryKeyword: "footbag hacky sack profesional",
    secondaryKeywords: ["pelota pies 32 paneles", "hacky sack relleno arena acero", "dirtbag zeekio footbag"],
    title: "Footbags (Hacky Sacks) de 14 y 32 Paneles: Mejores en Amazon",
    metaDescription: "Comparamos los mejores footbags rellenos de arena y microbolas de acero para stalls y freestyle con los pies: Dirtbag, Zeekio y Duncan.",
    amazonBrandsModels: ["Dirtbag Footbag", "Zeekio Footbag", "Duncan Footbag"],
  },
];

// 4) 12 BRAND GUIDES (all vault, no image)
const BRANDS = [
  {
    cluster: "pelotas-de-malabares",
    slug: "marca-zeekio-malabares-catalogo-modelos",
    primaryKeyword: "zeekio malabares catalogo modelos",
    secondaryKeywords: ["pelotas zeekio galaxy taylor tries", "clavas zeekio pegasus", "marca zeekio opiniones"],
    title: "Zeekio Malabares: Guía de Marca y Mejores Modelos en Amazon",
    metaDescription: "Repaso completo a la gama Zeekio en Amazon: pelotas Taylor Tries y Galaxy, clavas Pegasus, diábolo Master Spin, aros Classic y Pro Kit.",
    amazonBrandsModels: ["Zeekio Taylor Tries", "Zeekio Galaxy 12-Panel", "Zeekio Pegasus", "Zeekio Master Spin", "Zeekio Pro Juggling Kit"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "marca-higgins-brothers-pelotas-clavas",
    primaryKeyword: "higgins brothers malabares marca",
    secondaryKeywords: ["pelotas higgins brothers 130g", "clavas spirit higgins", "material circo canadiense"],
    title: "Higgins Brothers: Guía de Marca y Productos Estrella en Amazon",
    metaDescription: "Conoce el catálogo real de Higgins Brothers en Amazon: sus legendarias beanbags cosidas a mano de 130 g, clavas Spirit, platos y packs escolares.",
    amazonBrandsModels: ["Higgins Brothers Pro 130g", "Higgins Brothers Spirit", "Higgins Brothers Juggling Rings", "Higgins Brothers Spinning Plate"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "marca-speevers-pelotas-xballs-glow",
    primaryKeyword: "speevers malabares xballs glow",
    secondaryKeywords: ["marca speevers opiniones", "speevers pelotas impermeables", "speevers led usb"],
    title: "Speevers Malabares: Comparativa de Xballs y Gama Glow LED",
    metaDescription: "Analizamos los productos estrella de Speevers en Amazon: pelotas impermeables Xballs para exterior y la línea luminosa recargable Speevers Glow.",
    amazonBrandsModels: ["Speevers Xballs", "Speevers Glow LED", "Speevers Beginner Balls"],
  },
  {
    cluster: "diabolos",
    slug: "marca-juggle-dream-catalogo-amazon",
    primaryKeyword: "juggle dream malabares catalogo",
    secondaryKeywords: ["juggle dream diabolos pelotas clavas", "marca juggle dream opiniones", "cyclone quartz neo flower stick"],
    title: "Juggle Dream en Amazon: Guía Completa de Diábolos, Pelotas y Más",
    metaDescription: "El catálogo completo de Juggle Dream disponible en Amazon: diábolos Cyclone Quartz V2 y Jester, pelotas Thud/Uglies, Neo Flower Stick y platos chinos.",
    amazonBrandsModels: ["Juggle Dream Cyclone Quartz V2", "Juggle Dream Jester", "Juggle Dream Neo Flower Stick", "Juggle Dream Thud", "Juggle Dream Spinning Plate"],
  },
  {
    cluster: "diabolos",
    slug: "marca-sundia-diabolos-gamas-comparativa",
    primaryKeyword: "sundia diabolos marca modelos",
    secondaryKeywords: ["sundia shining fly magforce evo", "diabolos taiwaneses profesionales", "cual sundia elegir"],
    title: "Diábolos Sundia: Comparativa de Gamas Shining, Fly y Magforce",
    metaDescription: "Diferencias exactas entre las series Shining, Fly, Evo y Magforce de Sundia: pesos, copas, sistemas de triple rodamiento y qué modelo comprar.",
    amazonBrandsModels: ["Sundia Shining Triple Bearing", "Sundia Fly", "Sundia Magforce", "Sundia Evo"],
  },
  {
    cluster: "diabolos",
    slug: "marca-mister-babache-circo-suizo",
    primaryKeyword: "mister babache malabares marca",
    secondaryKeywords: ["mister babache finesse arlequin", "material escuelas circo suiza", "mister babache aros pelotas"],
    title: "Mister Babache: Guía de Marca del Clásico Material de Circo",
    metaDescription: "Recorremos los modelos clave de la firma suiza Mister Babache: diábolos Finesse y Arlequin, pelotas de mijo y rusas, aros junior y platos chinos.",
    amazonBrandsModels: ["Mister Babache Finesse", "Mister Babache Arlequin", "Mister Babache Rings Junior", "Mister Babache Prima"],
  },
  {
    cluster: "clavas-y-mazas",
    slug: "marca-henrys-malabares-alemania-guia",
    primaryKeyword: "henrys malabares marca catalogo",
    secondaryKeywords: ["clavas henrys pirouette loop delphin", "diabolos henrys circus vision", "henrys alemania calidad"],
    title: "Henrys Malabares: Guía de Marca de Clavas, Diábolos y Aros",
    metaDescription: "Todo sobre la marca alemana Henrys: cómo elegir entre clavas Pirouette, Loop y Delphin, diábolos Circus, Vision y Beach, aros de 32,5 cm y cigar boxes.",
    amazonBrandsModels: ["Henrys Pirouette", "Henrys Loop", "Henrys Delphin", "Henrys Circus Free", "Henrys Juggling Rings 32.5cm"],
  },
  {
    cluster: "clavas-y-mazas",
    slug: "marca-play-juggling-italia-catalogo",
    primaryKeyword: "play juggling marca modelos",
    secondaryKeywords: ["play px3 px4 mmx sil-x", "malabares italianos profesionales", "play juggling amazon"],
    title: "Play Juggling: Guía de Marca (PX3, PX4, MMX, Sil-X y Prima)",
    metaDescription: "Explicamos el ecosistema modular italiano de Play Juggling: pelotas MMX y Sil-X de silicona líquida, clavas PX3/PX4 Sirius y Quantum, aros y platos.",
    amazonBrandsModels: ["Play PX3 Sirius", "Play PX3 Quantum", "Play MMX 67mm", "Play Sil-X 75mm", "Play Prima One-Piece"],
  },
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "marca-fun-in-motion-toys-glow-spinballs",
    primaryKeyword: "fun in motion toys malabares led",
    secondaryKeywords: ["wes peden glow.0 spinballs", "juguetes luminosos flow arts", "fun in motion amazon"],
    title: "Fun in Motion Toys: Guía de Wes Peden Glow.0 y Spinballs Poi",
    metaDescription: "Analizamos el catálogo de malabares LED de Fun in Motion Toys en Amazon: las pelotas Wes Peden Glow.0 y la gama de cariocas luminosas Spinballs.",
    amazonBrandsModels: ["Fun in Motion Wes Peden Glow.0", "Fun in Motion Spinballs LED Poi"],
  },
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "marca-ultrapoi-flow-arts-led-guia",
    primaryKeyword: "ultrapoi marca cariocas led",
    secondaryKeywords: ["ultrapoi orbpoi helixpoi", "poi led recargables usb", "ultrapoi opiniones"],
    title: "UltraPoi: Comparativa de OrbPoi, HelixPoi y Accesorios LED",
    metaDescription: "Guía completa de la marca UltraPoi en Amazon para artistas de flow arts: diferencias entre OrbPoi de contacto y HelixPoi, baterías y pomos LED.",
    amazonBrandsModels: ["UltraPoi OrbPoi", "UltraPoi HelixPoi"],
  },
  {
    cluster: "flower-sticks-y-kendama",
    slug: "marcas-sweets-kendamas-vs-krom-guia",
    primaryKeyword: "sweets kendamas y krom catalogo",
    secondaryKeywords: ["mejores marcas kendama", "sweets radar boost krom pop", "comprar kendama oficial"],
    title: "Sweets Kendamas y Krom: Guía de las Dos Grandes Marcas",
    metaDescription: "Recorrido por las colecciones oficiales de Sweets Kendamas (Starter, Prime Radar) y Krom (Pop, Strogo) en Amazon para elegir según tu estilo.",
    amazonBrandsModels: ["Sweets Kendamas Prime Radar", "Krom Kendama Pop", "Kendama USA Kaizen"],
  },
  {
    cluster: "equilibrio-circense",
    slug: "marcas-qu-ax-y-gibbon-equilibrio-circo",
    primaryKeyword: "qu-ax monociclos y gibbon slackline",
    secondaryKeywords: ["gama qu-ax luxus onlyone muni", "gibbon classicline jibline", "equilibrio aleman amazon"],
    title: "QU-AX y Gibbon: Guía de las Marcas Líderes en Equilibrio",
    metaDescription: "Desglosamos las gamas alemanas de monociclos QU-AX / OnlyOne y las cintas de slackline Gibbon ClassicLine y JibLine disponibles en Amazon.",
    amazonBrandsModels: ["QU-AX Luxus 20", "OnlyOne 20", "QU-AX Muni", "Gibbon ClassicLine 15m", "Gibbon JibLine"],
  },
];

// 5) 16 VS-COMPARISONS (2 per cluster — all vault, no image)
const VS_COMPARISONS = [
  // C1
  {
    cluster: "pelotas-de-malabares",
    slug: "zeekio-taylor-tries-vs-higgins-brothers-pro",
    primaryKeyword: "zeekio taylor tries vs higgins brothers",
    secondaryKeywords: ["110g 62mm vs 130g 66mm", "mejores beanbags comparativa", "cual pelota elegir"],
    title: "Zeekio Taylor Tries vs Higgins Brothers Pro: ¿Cuál Comprar?",
    metaDescription: "Duelo directo entre Zeekio Taylor Tries (110 g, 62 mm) y Higgins Brothers Pro (130 g, 66 mm): tamaño, tacto, 5 pelotas y veredicto según tu mano.",
    amazonBrandsModels: ["Zeekio Taylor Tries", "Higgins Brothers Pro 130g"],
  },
  {
    cluster: "pelotas-de-malabares",
    slug: "play-sil-x-vs-play-mmx-comparativa",
    primaryKeyword: "play sil-x vs play mmx",
    secondaryKeywords: ["silicona liquida vs mijo pvc", "pelota rusa vs beanbag hibrida", "play juggling comparativa"],
    title: "Play Sil-X vs Play MMX: Silicona Líquida frente a Mijo en PVC",
    metaDescription: "Comparamos Play Sil-X (75 mm, silicona líquida) y Play MMX (67 mm, mijo): rebote, visibilidad, trucos de pies y cuál encaja mejor con tu nivel.",
    amazonBrandsModels: ["Play Sil-X 75mm", "Play MMX 67mm"],
  },
  // C2
  {
    cluster: "diabolos",
    slug: "cyclone-quartz-v2-vs-sundia-shining",
    primaryKeyword: "cyclone quartz v2 vs sundia shining",
    secondaryKeywords: ["juggle dream vs sundia diabolo", "diabolo 30 euros vs 60 euros", "triple rodamiento comparativa"],
    title: "Cyclone Quartz V2 vs Sundia Shining: ¿Merece la Pena Subir?",
    metaDescription: "Enfrentamos el superventas Juggle Dream Cyclone Quartz V2 (215 g) al profesional Sundia Shining (258 g): spin, tamaño, silencio y relación calidad-precio.",
    amazonBrandsModels: ["Juggle Dream Cyclone Quartz V2", "Sundia Shining Triple Bearing"],
  },
  {
    cluster: "diabolos",
    slug: "diabolo-triple-rodamiento-vs-eje-fijo",
    primaryKeyword: "diabolo triple rodamiento vs eje fijo",
    secondaryKeywords: ["eje libre vs eje fijo cual comprar", "diabolo bearing ventajas contras", "henrys circus vs quartz"],
    title: "Diábolo de Triple Rodamiento vs Eje Fijo: Comparativa de Compra",
    metaDescription: "Diferencias comerciales y prácticas entre diábolo con rodamientos y eje fijo: velocidad de aprendizaje, ascensor, mantenimiento y mejores modelos.",
    amazonBrandsModels: ["Juggle Dream Cyclone Quartz V2", "Henrys Circus", "Juggle Dream Jester"],
  },
  // C3
  {
    cluster: "clavas-y-mazas",
    slug: "henrys-pirouette-vs-play-px3-sirius",
    primaryKeyword: "henrys pirouette vs play px3 sirius",
    secondaryKeywords: ["alma madera fresno vs plastico px3", "mejores clavas duelo", "pirouette o sirius"],
    title: "Henrys Pirouette vs Play PX3 Sirius: Duelo de Clavas Pro",
    metaDescription: "Comparamos las dos clavas más populares del mundo: alma de fresno alemana de Henrys Pirouette frente al núcleo flexible irrompible de Play PX3 Sirius.",
    amazonBrandsModels: ["Henrys Pirouette", "Play PX3 Sirius"],
  },
  {
    cluster: "clavas-y-mazas",
    slug: "play-px3-sirius-vs-play-px3-quantum",
    primaryKeyword: "play px3 sirius vs quantum",
    secondaryKeywords: ["cuerpo largo vs cuerpo corto clavas", "passing vs giro rapido", "play px3 cual elegir"],
    title: "Play PX3 Sirius vs PX3 Quantum: Giro Lento o Velocidad Técnica",
    metaDescription: "Misma longitud de 52 cm pero distinta geometría: comparamos Play PX3 Sirius y PX3 Quantum para decidir si priorizas passing suave o combos rápidos.",
    amazonBrandsModels: ["Play PX3 Sirius", "Play PX3 Quantum"],
  },
  // C4
  {
    cluster: "aros-y-platos-chinos",
    slug: "henrys-rings-vs-play-juggling-rings",
    primaryKeyword: "henrys rings vs play juggling rings",
    secondaryKeywords: ["comparativa aros malabares 32cm", "bordes suaves aros circo", "mejores aros duelo"],
    title: "Henrys Rings vs Play Juggling Rings: Comparativa de Aros 32 cm",
    metaDescription: "Enfrentamos los aros alemanes Henrys (32,5 cm) a los italianos Play Juggling (32 cm): suavidad de bordes, peso real, colores UV y durabilidad.",
    amazonBrandsModels: ["Henrys Juggling Rings 32.5cm", "Play Juggling Rings 32cm"],
  },
  {
    cluster: "aros-y-platos-chinos",
    slug: "platos-chinos-flexibles-vs-rigidos",
    primaryKeyword: "platos chinos flexibles vs rigidos",
    secondaryKeywords: ["cual plato chino comprar", "plato blando ninos vs escenario", "juggle dream vs henrys plato"],
    title: "Platos Chinos Flexibles vs Rígidos: Cuál Elegir según tu Nivel",
    metaDescription: "Comparamos estabilidad, resistencia a caídas y precisión en lanzamientos entre platos chinos blandos y rígidos de Juggle Dream, Play y Henrys.",
    amazonBrandsModels: ["Juggle Dream Spinning Plate", "Henrys Spinning Plate", "Play Spinning Plate"],
  },
  // C5
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "wes-peden-glow-0-vs-speevers-glow-led",
    primaryKeyword: "wes peden glow 0 vs speevers glow",
    secondaryKeywords: ["duelo pelotas malabares led", "mejores bolas luminosas usb", "glow 0 vs speevers"],
    title: "Wes Peden Glow.0 vs Speevers Glow: Duelo de Pelotas LED USB",
    metaDescription: "Comparamos peso, brillo, modos estroboscópicos y batería entre las Wes Peden Glow.0 y las Speevers Glow LED en Amazon para elegir las mejores.",
    amazonBrandsModels: ["Fun in Motion Wes Peden Glow.0", "Speevers Glow LED"],
  },
  {
    cluster: "malabares-led-y-flow-arts",
    slug: "ultrapoi-orbpoi-vs-spinballs-led-poi",
    primaryKeyword: "ultrapoi orbpoi vs spinballs led poi",
    secondaryKeywords: ["cariocas led comparativa", "contact poi vs poi iniciacion", "cual poi led comprar"],
    title: "UltraPoi OrbPoi vs Spinballs LED Poi: ¿Qué Cariocas Comprar?",
    metaDescription: "Cara a cara entre las cariocas LED de iniciación Spinballs y el sistema profesional de contacto UltraPoi OrbPoi: peso, modos RGB y precio.",
    amazonBrandsModels: ["UltraPoi OrbPoi", "Fun in Motion Spinballs LED Poi"],
  },
  // C6
  {
    cluster: "flower-sticks-y-kendama",
    slug: "flower-stick-vs-devil-stick-comparativa",
    primaryKeyword: "flower stick vs devil stick",
    secondaryKeywords: ["baston flor vs palo del diablo", "con flecos vs sin flecos", "cual baston comprar primero"],
    title: "Flower Stick vs Devil Stick: Diferencias y Cuál Comprar Primero",
    metaDescription: "Explicamos cómo cambian la velocidad de giro, el agarre de silicona y la curva de aprendizaje entre un Flower Stick con flecos y un Devil Stick cónico.",
    amazonBrandsModels: ["Juggle Dream Neo Flower Stick", "Henrys Devil Stick", "Play Bravo Flower Stick"],
  },
  {
    cluster: "flower-sticks-y-kendama",
    slug: "sweets-kendamas-radar-vs-krom-pop",
    primaryKeyword: "sweets kendamas vs krom pop",
    secondaryKeywords: ["prime radar vs krom pop", "mejor kendama principiantes duelo", "sticky clear vs rubber"],
    title: "Sweets Kendamas Radar vs Krom Pop: Comparativa Cara a Cara",
    metaDescription: "Enfrentamos los dos kendamas más vendidos en Amazon: forma de copas, adherencia de pintura para Lighthouse/Lunar, madera y cuál elegir primero.",
    amazonBrandsModels: ["Sweets Kendamas Prime Radar", "Krom Kendama Pop"],
  },
  // C7
  {
    cluster: "equilibrio-circense",
    slug: "qu-ax-luxus-vs-onlyone-20-monociclo",
    primaryKeyword: "qu-ax luxus vs onlyone 20",
    secondaryKeywords: ["comparativa monociclos 20 pulgadas", "cual monociclo comprar", "qu-ax vs onlyone diferencias"],
    title: "QU-AX Luxus vs OnlyOne 20\": ¿Qué Monociclo Elegir?",
    metaDescription: "Comparamos cuadro, sillín, llanta y resistencia a saltos entre el QU-AX Luxus 20\" y el económico OnlyOne 20\" para aprender con seguridad.",
    amazonBrandsModels: ["QU-AX Luxus 20", "OnlyOne 20"],
  },
  {
    cluster: "equilibrio-circense",
    slug: "indo-board-original-vs-rola-bola-circo",
    primaryKeyword: "indo board vs rola bola circo",
    secondaryKeywords: ["tabla equilibrio surf vs circo", "rola bola topes seguridad", "cual tabla equilibrio comprar"],
    title: "Indo Board Original vs Rola Bola de Circo: Comparativa Real",
    metaDescription: "Diferencias de tamaño de tabla, velocidad del rodillo y topes de seguridad entre Indo Board Original y una Rola Bola clásica para malabarear encima.",
    amazonBrandsModels: ["Indo Board Original", "Juggle Dream Rola Bola"],
  },
  // C8
  {
    cluster: "accesorios-y-manipulacion",
    slug: "speevers-xballs-vs-zeekio-galaxy-leather",
    primaryKeyword: "speevers xballs vs zeekio galaxy",
    secondaryKeywords: ["cuero sintetico impermeable vs cuero natural", "pelotas exterior vs escenario", "duelo pelotas 12 paneles"],
    title: "Speevers Xballs vs Zeekio Galaxy: Impermeable vs Cuero Natural",
    metaDescription: "Comparamos las Speevers Xballs sintéticas impermeables con las Zeekio Galaxy de cuero natural de 12 paneles: mantenimiento, tacto y durabilidad.",
    amazonBrandsModels: ["Speevers Xballs", "Zeekio Galaxy 12-Panel"],
  },
  {
    cluster: "accesorios-y-manipulacion",
    slug: "henrys-loop-vs-play-prima-clavas",
    primaryKeyword: "henrys loop vs play prima clavas",
    secondaryKeywords: ["comparativa clavas iniciacion", "una pieza vs mango blando fresno", "primeras clavas malabares"],
    title: "Henrys Loop vs Play Prima: ¿Qué Clavas de Inicio Comprar?",
    metaDescription: "Duelo entre las dos mejores clavas de iniciación en Amazon: alma de fresno y mango blando de Henrys Loop frente al moldeado irrompible de Play Prima.",
    amazonBrandsModels: ["Henrys Loop", "Play Prima One-Piece"],
  },
];

// 6) 140 INFORMATIONAL ARTICLES (exact 24 Day-1 indexed [3 per cluster] + 116 Vault, 0 images)
// Format: [cluster, day1, slug, primaryKeyword, title, metaDescription, sampleAmazonModel]
const INFO_RAW = [
  // === CLUSTER 1: pelotas-de-malabares (24 guides: 3 Day-1 + 21 Vault) ===
  ["pelotas-de-malabares", true, "como-hacer-malabares-con-3-pelotas-paso-a-paso", "como hacer malabares con 3 pelotas", "Cómo Hacer Malabares con 3 Pelotas Paso a Paso desde Cero", "Aprende la cascada de 3 pelotas desde cero con la progresión probada de 1, 2 y 3 lanzamientos, corrección de postura y ejercicios diarios de 15 minutos.", "Zeekio Taylor Tries"],
  ["pelotas-de-malabares", true, "truco-mills-mess-3-pelotas-tutorial", "mills mess malabares tutorial", "Cómo Hacer Mills Mess con 3 Pelotas: Tutorial Paso a Paso", "Domina el Mills Mess paso a paso: desglose de brazos cruzados, ritmo de lanzamientos por debajo y ejercicios puente para encadenar el patrón sin choques.", "Higgins Brothers Pro 130g"],
  ["pelotas-de-malabares", true, "peso-diametro-ideal-pelotas-malabares-mano", "peso y tamano ideal pelotas malabares", "Qué Peso y Diámetro de Pelota de Malabares Elegir según tu Mano", "Tabla exacta de milímetros (60 a 78 mm) y gramos (90 a 140 g) según el tamaño de tu palma y si practicas 3, 4 o 5 pelotas en interior o exterior.", "Play MMX 67mm"],
  ["pelotas-de-malabares", false, "aprender-malabares-2-pelotas-una-mano", "malabares con 2 pelotas en una mano", "Cómo Hacer Malabares con 2 Pelotas en Una Sola Mano", "Domina el patrón de 2 pelotas en una mano en columnas y círculo interior/exterior para preparar el salto a 4 pelotas y fortalecer tu mano no dominante.", "Speevers Xballs"],
  ["pelotas-de-malabares", false, "corregir-error-pasar-segunda-pelota-pared", "error comun aprender malabares pasar pelota", "Por Qué Pasas la Segunda Pelota en Vez de Lanzarla (y Solución)", "El truco de practicar frente a una pared o cama para eliminar el hábito de pasar la segunda bola de mano a mano y fijar lanzamientos verticales limpios.", "Zeekio Taylor Tries"],
  ["pelotas-de-malabares", false, "patron-la-ducha-shower-3-pelotas", "truco la ducha shower malabares", "Cómo Hacer la Ducha (Shower 51) con 3 Pelotas Paso a Paso", "Aprende el clásico truco circular de la Ducha con 3 pelotas: diferencia entre lanzamiento alto (5) y pase rápido horizontal (1) sin perder el ritmo.", "Higgins Brothers Pro 130g"],
  ["pelotas-de-malabares", false, "cascada-invertida-reverse-cascade-3-pelotas", "cascada invertida malabares", "Cascada Invertida (Reverse Cascade): Técnica de Lanzamiento Exterior", "Cómo lanzar por fuera hacia dentro para dominar la cascada invertida con 3 pelotas, base imprescindible para el Molino, Burke's Barrage y Mills Mess.", "Play MMX 67mm"],
  ["pelotas-de-malabares", false, "truco-half-shower-media-ducha-malabares", "half shower media ducha malabares", "Half-Shower (Media Ducha) con 3 Pelotas: Guía de Transición", "Domina el patrón asimétrico Half-Shower combinando un lanzamiento por fuera y otro por dentro para ganar control visual y preparar la Ducha completa.", "Speevers Xballs"],
  ["pelotas-de-malabares", false, "truco-columnas-columns-y-fake-columns", "truco columnas malabares 3 pelotas", "Columnas y Columnas Falsas con 3 Pelotas: Variaciones Visuales", "Aprende a mantener tres pelotas subiendo y bajando en líneas verticales paralelas, incluyendo el efecto óptico del yo-yo y las columnas síncronas.", "Zeekio Taylor Tries"],
  ["pelotas-de-malabares", false, "truco-la-caja-box-4-2x-malabares", "truco box la caja malabares", "Cómo Hacer The Box (La Caja 4,2x) con 3 Pelotas Paso a Paso", "Desglose completo de The Box: sincronía de un lanzamiento vertical (4) con un pase horizontal veloz (2x) y ejercicios para ambos lados.", "Play Sil-X 75mm"],
  ["pelotas-de-malabares", false, "truco-burkes-barrage-3-pelotas", "burkes barrage malabares tutorial", "Burke's Barrage con 3 Pelotas: Técnica de Arrastre y Fluidez", "Aprende uno de los trucos más elegantes del malabarismo moderno: ritmo de 423 con acarreo circular sobre el arco de la pelota contraria.", "Higgins Brothers Pro 130g"],
  ["pelotas-de-malabares", false, "truco-la-fabrica-factory-3-pelotas", "truco la fabrica factory malabares", "La Fábrica (The Factory): El Truco Mecánico con 3 Pelotas", "Tutorial paso a paso de La Fábrica, el patrón que imita el movimiento de un brazo robótico soltando una bola desde arriba sobre dos columnas.", "Zeekio Taylor Tries"],
  ["pelotas-de-malabares", false, "truco-el-molino-windmill-3-pelotas", "truco el molino windmill malabares", "El Molino (Windmill) con 3 Pelotas: El Puente hacia Mills Mess", "Cómo encadenar lanzamientos cruzados en un solo sentido con el Molino, el ejercicio puente perfecto antes de lanzarte al Mills Mess.", "Speevers Xballs"],
  ["pelotas-de-malabares", false, "truco-boston-mess-y-rubensteins-revenge", "boston mess y rubensteins revenge", "Boston Mess y Rubenstein's Revenge: Trucos Avanzados de 3 Bolas", "Progresión técnica para malabaristas intermedios que ya dominan el Mills Mess y quieren añadir columnas cruzadas y giros de muñeca de alto nivel.", "Zeekio Galaxy 12-Panel"],
  ["pelotas-de-malabares", false, "pasar-de-3-a-4-pelotas-fuente-asincrona", "como hacer malabares con 4 pelotas", "Cómo Hacer Malabares con 4 Pelotas: La Fuente Síncrona y Asíncrona", "Por qué 4 pelotas nunca se cruzan de mano: progresión exacta desde 2 bolas en cada mano hasta la Fuente estable sin colisiones en el centro.", "Zeekio Taylor Tries"],
  ["pelotas-de-malabares", false, "como-entrenar-cascada-5-pelotas-flashes", "como hacer malabares con 5 pelotas", "Cómo Entrenar la Cascada de 5 Pelotas: De Flashes a Qualify", "Plan progresivo de 8 semanas con Siteswaps puente (55500, 552, 5551) para lanzar 5 pelotas a altura uniforme y alcanzar tus primeras 10 capturas.", "Play MMX 67mm"],
  ["pelotas-de-malabares", false, "tecnica-multiplex-lanzar-dos-pelotas-vez", "multiplex malabares dos pelotas", "Multiplex en Malabares: Cómo Lanzar Dos Pelotas con Una Mano", "Técnica de agarre apilado y dividido (split multiplex) para lanzar dos pelotas a la vez con control de separación vertical y salidas espectaculares.", "Play Sil-X 75mm"],
  ["pelotas-de-malabares", false, "capturas-especiales-claw-penguin-espalda", "claw catch y penguin catch malabares", "Capturas Especiales: Claw Catch, Penguin Catch y Tras la Espalda", "Mejora la expresividad de tu cascada aprendiendo capturas en garra desde arriba, palma girada estilo pingüino y lanzamientos por detrás de la espalda.", "Higgins Brothers Pro 130g"],
  ["pelotas-de-malabares", false, "iniciacion-contact-juggling-mariposa-cuna", "como empezar contact juggling", "Iniciación al Contact Juggling: Mariposa, Cuna y Rodamiento", "Primeros ejercicios de malabarismo de contacto con esfera acrílica de 76 a 100 mm: equilibrio en dorso de la mano, efecto flotación y palma-mariposa.", "Juggle Dream Contact Acrylic"],
  ["pelotas-de-malabares", false, "fisica-malabarismo-de-rebote-bounce", "tecnica bounce juggling rebote", "Malabarismo de Rebote (Bounce Juggling): Fuerza vs Elevación", "Diferencias entre rebote por elevación (lift bounce) y rebote forzado (force bounce), lectura de superficies duras y patrones con 3 a 5 pelotas.", "Play G-Force Bounce"],
  ["pelotas-de-malabares", false, "limpiar-conservar-pelotas-mijo-cuero-silicona", "como limpiar pelotas de malabares", "Cómo Limpiar y Conservar Pelotas de Mijo, Cuero y Silicona", "Guía de mantenimiento según el relleno: por qué nunca debes sumergir pelotas de semillas de mijo en agua y cómo lavar PVC, silicona líquida y cuero.", "Speevers Xballs"],
  ["pelotas-de-malabares", false, "hacer-pelotas-malabares-caseras-cuando-cambiar", "como hacer pelotas malabares caseras", "Pelotas de Malabares Caseras (Globos y Arroz) vs Calibradas", "Tutorial rápido para fabricar 3 pelotas rusas o de globos en casa en 10 minutos y señales claras de cuándo dar el salto a material profesional calibrado.", "Duncan Juggling Balls"],
  ["pelotas-de-malabares", false, "postura-ergonomica-malabarista-codos-mirada", "postura correcta hacer malabares", "Postura Ergonómica del Malabarista: Codos, Hombros y Mirada", "Por qué mirar las manos arruina tu cascada: ajustes clave de ángulo de codos a 90°, relajación escapular y punto fijo de enfoque en el cenit del arco.", "Zeekio Taylor Tries"],
  ["pelotas-de-malabares", false, "rutina-15-minutos-aprender-malabares-7-dias", "rutina aprender malabares en 7 dias", "Rutina de 15 Minutos al Día para Dominar 3 Pelotas en 7 Días", "Calendario diario de microsesiones cronometradas diseñadas para consolidar la memoria motora durante el sueño sin frustración ni sobrecarga de antebrazos.", "Higgins Brothers Pro 130g"],

  // === CLUSTER 2: diabolos (18 guides: 3 Day-1 + 15 Vault) ===
  ["diabolos", true, "como-acelerar-diabolo-rapido-desde-cero", "como acelerar el diabolo rapido", "Cómo Acelerar el Diábolo Rápido desde Cero: Técnicas Clave", "Aprende a generar velocidad real en tu diábolo desde el primer día: arranque en el suelo, látigo (whipping), aceleración china y sincronía de muñeca.", "Juggle Dream Cyclone Quartz V2"],
  ["diabolos", true, "como-corregir-inclinacion-diabolo-tilt", "como corregir inclinacion diabolo", "Cómo Corregir la Inclinación del Diábolo para que No se Vuelque", "Domina el control de plano (tilt control) empujando hacia delante o atrás el palo dominante para nivelar el eje en menos de dos segundos.", "Henrys Circus Free"],
  ["diabolos", true, "longitud-exacta-cuerda-diabolo-estatura", "longitud cuerda diabolo estatura", "Cómo Calcular la Longitud Exacta de la Cuerda del Diábolo", "Fórmula práctica según tu altura (suelo a axila/hombro), tabla en centímetros para niños y adultos y cómo influye en trucos largos o Vertax.", "Henrys Yellow Diabolo String"],
  ["diabolos", false, "primeros-5-trucos-diabolo-principiantes", "trucos faciles diabolo principiantes", "Los 5 Primeros Trucos de Diábolo: Lanzamiento, Trapecio y Más", "Progresión ordenada de tus primeros trucos vistosos: lanzamiento alto con captura amortiguada, trapecio, cuna del gato, giro alrededor del brazo y suicidio.", "Juggle Dream Jester"],
  ["diabolos", false, "truco-ascensor-elevator-diabolo-fijo-rodamientos", "truco ascensor diabolo", "Cómo Hacer el Ascensor (Elevator) en Diábolo Fijo y Rodamientos", "Por qué el ascensor clásico patina en diábolos de triple rodamiento y qué técnica exacta de nudo y tensión funciona en cada tipo de eje.", "Juggle Dream Cyclone Quartz V2"],
  ["diabolos", false, "truco-genocide-y-suicidio-infinito-diabolo", "truco genocide diabolo tutorial", "Introducción al Genocide y Suicidio Infinito con Diábolo", "Tutorial paso a paso para soltar un palo en el aire y atrapar el bucle de la cuerda sin perder inercia, aprovechando el triple rodamiento.", "Sundia Shining Triple Bearing"],
  ["diabolos", false, "que-es-vertax-excalibur-diabolo-vertical", "diabolo vertical vertax excalibur", "Qué es el Vertax (Excalibur) y Cómo Girar el Diábolo en Vertical", "Cómo levantar el plano del diábolo 90 grados para jugar en eje vertical sin golpear las copas, aceleración lateral y primeros lanzamientos Vertax.", "Sundia Magforce"],
  ["diabolos", false, "como-empezar-con-2-diabolos-una-cuerda", "como jugar con 2 diabolos", "Cómo Empezar con 2 Diábolos en Una Sola Cuerda (2D Shuffle)", "Requisitos de velocidad, arranque simultáneo y transición al shuffle continuo de dos diábolos con consejos sobre peso ideal de copas.", "Sundia Fly"],
  ["diabolos", false, "como-cambiar-cuerda-diabolo-nudo-baquetas", "como cambiar cuerda de diabolo", "Cómo Cambiar la Cuerda del Diábolo y Qué Nudo Usar en Cada Palo", "Guía paso a paso para enhebrar y anudar cuerda nueva en palos de madera, aluminio, fibra de vidrio y carbono sin que se suelte ni roce.", "Henrys Carbon Handsticks"],
  ["diabolos", false, "mantenimiento-eje-triple-rodamiento-diabolo", "mantenimiento rodamientos diabolo", "Mantenimiento del Triple Rodamiento del Diábolo: Limpieza Segura", "Por qué nunca debes aplicar aceite espeso o WD-40 al rodamiento de tu diábolo y cómo limpiarlo en seco si entra arena o polvo del parque.", "Juggle Dream Cyclone Quartz V2"],
  ["diabolos", false, "por-que-se-rompe-cuerda-diabolo-solucion", "por que se corta cuerda diabolo", "Por Qué se Desgasta Rápido la Cuerda del Diábolo y Cómo Evitarlo", "Causas ocultas de desgaste prematuro (aristas en el eje, nudos abrasivos y tensión excesiva) y cada cuántas horas sustituir el hilo.", "Henrys Yellow Diabolo String"],
  ["diabolos", false, "trucos-grind-sobre-palo-y-dedo-diabolo", "grind palo y dedo diabolo", "Trucos de Grind sobre el Palo y el Dedo con Diábolo", "Cómo aterrizar el eje girando directamente sobre la baqueta o el dedo índice, inclinar para deslizar hacia arriba y volver a la cuerda sin frenar.", "Juggle Dream Hurricane Extreme"],
  ["diabolos", false, "diferencias-biomecanicas-aprender-eje-fijo-vs-bearing", "aprender diabolo eje fijo o rodamientos", "Biomecánica del Aprendizaje: ¿Eje Fijo o Triple Rodamiento?", "Análisis técnico de cómo cambia la sensación en la cuerda, la corrección de giro y la transferencia de trucos según el eje con el que te inicies.", "Henrys Circus"],
  ["diabolos", false, "practicar-lanzamientos-altos-diabolo-viento", "lanzamientos altos diabolo viento", "Cómo Controlar Lanzamientos Altos de Diábolo con Viento Exterior", "Ajuste de ángulo de salida, lectura de la deriva lateral en parques y cómo amortiguar la recepción elástica con la cuerda abierta.", "Henrys Vision"],
  ["diabolos", false, "nudos-magicos-wraps-eje-diabolo-sin-frenar", "wraps y nudos en el diabolo", "Wraps y Nudos Mágicos en el Diábolo sin Perder Velocidad de Giro", "Aprende el sentido correcto de envoltura (wrap) respecto a la rotación del eje para ejecutar sueltas limpias, látigos y figuras de cuerda.", "Sundia Shining Triple Bearing"],
  ["diabolos", false, "equilibrar-peso-diabolo-kits-luces-led", "equilibrar diabolo con luces led", "Cómo Montar y Equilibrar Kits LED en tu Diábolo sin Vibraciones", "Ajuste de tornillería central y distribución simétrica de baterías al añadir módulos luminosos laterales para evitar bamboleo en giros rápidos.", "Juggle Dream LED Diabolo Kit"],
  ["diabolos", false, "ensenar-diabolo-ninos-sin-enredos", "como ensenar diabolo a ninos", "Cómo Enseñar Diábolo a Niños de 6 a 10 Años sin Frustración", "Ajuste corto de cuerda, ejercicios previos de equilibrio estático y juegos de aceleración progresiva ideales para colegios y talleres familiares.", "Juggle Dream Jester"],
  ["diabolos", false, "trucos-soles-brazos-pierna-diabolo", "soles con el diabolo tutorial", "Soles Alrededor del Brazo y la Pierna con Diábolo: Progresión", "Cómo mantener la fuerza centrífuga constante al girar el diábolo en círculos completos por fuera del brazo y bajo la pierna.", "Henrys Beach"],

  // === CLUSTER 3: clavas-y-mazas (18 guides: 3 Day-1 + 15 Vault) ===
  ["clavas-y-mazas", true, "como-lanzar-clava-malabares-un-giro-limpio", "como lanzar clavas de malabares", "Cómo Sujetar y Lanzar una Clava para Lograr 1 Giro Limpio", "Domina el punto de agarre en el mango, el gesto de codo sin muñequeo brusco y el tiempo de rotación exacta para que la clava caiga siempre en tu palma.", "Henrys Loop"],
  ["clavas-y-mazas", true, "transicion-de-3-pelotas-a-3-clavas-puente", "pasar de pelotas a clavas malabares", "Transición de 3 Pelotas a 3 Clavas: Método Puente Paso a Paso", "La secuencia con 2 pelotas y 1 clava que elimina el miedo a los golpes y te permite encadenar tu primera cascada de 3 mazas en una semana.", "Play Prima One-Piece"],
  ["clavas-y-mazas", true, "fundamentos-passing-6-clavas-pareja-4-count", "como hacer passing con clavas", "Fundamentos del Passing de 6 Clavas en Pareja (4-Count y 2-Count)", "Distancia ideal entre malabaristas, ritmo de pases en mano derecha, conteo en voz alta y primeros patrones sincronizados entre dos personas.", "Play PX3 Sirius"],
  ["clavas-y-mazas", false, "evitar-golpes-dedos-munecas-atrapar-mazas", "evitar golpes manos clavas malabares", "Cómo Evitar Golpes en los Dedos al Atrapar Clavas de Malabares", "Por qué la clava golpea el pulgar cuando el giro llega tarde y cómo corregir altura, punto de liberación y amortiguación con el brazo.", "Henrys Loop"],
  ["clavas-y-mazas", false, "lanzamientos-doble-giro-y-flats-clavas", "doble giro y flats con clavas", "Dobles Giros (Double Spins) y Flats sin Rotación con Clavas", "Aprende a modular la velocidad angular de la maza para clavar lanzamientos altos de doble rotación y lanzamientos planos estilo escénico.", "Henrys Pirouette"],
  ["clavas-y-mazas", false, "equilibrio-clava-barbilla-nariz-palma", "equilibrio de clava en barbilla", "Equilibrio de Clava en la Barbilla, Nariz y Palma: Técnica Base", "Dónde fijar la vista (siempre en el extremo superior de la maza), postura cervical y microajustes de piernas para mantener el equilibrio mientras malabareas.", "Play PX3 Sirius"],
  ["clavas-y-mazas", false, "truco-kick-up-levantar-clava-con-el-pie", "truco kick up clava pie", "Truco Kick-Up: Cómo Levantar una Clava del Suelo con el Pie", "Ahorra cientos de flexiones de espalda aprendiendo a calzar el cuerpo de la clava sobre el empeine y proyectarla girando directo a tu mano.", "Play Prima One-Piece"],
  ["clavas-y-mazas", false, "flourishes-tijeras-giros-muneca-clavas", "flourishes y giros con clavas", "Flourishes, Tijeras y Giros de Muñeca (Club Swinging)", "Añade fluidez artística entre lanzamientos con adornos en el aire, molinetes laterales y cambios de sentido sin soltar el mango.", "Henrys Delphin"],
  ["clavas-y-mazas", false, "voces-de-mando-hup-y-mano-derecha-passing", "reglas passing malabares hup", "Voces de Mando (¡Hup!) y Códigos de Seguridad en Passing Grupal", "El lenguaje universal de los clubes de malabares para arrancar en sincronía, cambiar de ritmo al vuelo y avisar de pases en triángulos o feed.", "Play PX3 Sirius"],
  ["clavas-y-mazas", false, "como-salvar-pases-desviados-en-pareja", "salvar pases malos clavas passing", "Cómo Salvar Pases Cortos o Desviados sin Romper el Patrón", "Estrategias de recuperación activa en pareja: dar un paso atrás en vez de estirarte, convertir un pase bajo en doble giro y recolocar el compás.", "Henrys Pirouette"],
  ["clavas-y-mazas", false, "patrones-passing-3-y-4-malabaristas-feed", "patrones passing 3 malabaristas feed", "Patrones de Passing para 3 y 4 Malabaristas: Feed en Y y Estrella", "Diagrama de tiempos para el feed clásico de 1 alimentador y 2 receptores, rotaciones en triángulo y estrella sincronizada de 4 personas.", "Play PX3 Sirius"],
  ["clavas-y-mazas", false, "mills-mess-y-chops-con-3-clavas", "mills mess y chops con clavas", "Mills Mess y Chops con 3 Clavas: Control de Planos en el Aire", "Cómo adaptar el cruce de brazos y los cortes rápidos (chops) al volumen de 52 cm de las clavas evitando choques de cuerpos en el centro.", "Play PX3 Quantum"],
  ["clavas-y-mazas", false, "reparar-reencintar-mango-cambiar-knobs-clava", "reparar mango clava malabares", "Cómo Reencintar el Mango y Cambiar los Tacos (Knobs) de tus Clavas", "Guía de mantenimiento paso a paso para sustituir cinta deteriorada, apretar tornillos centrales y renovar topes EVA en clavas Henrys y Play.", "Henrys Pirouette"],
  ["clavas-y-mazas", false, "entrenar-4-clavas-fuente-asincrona", "como hacer malabares con 4 clavas", "Cómo Entrenar 4 Clavas en Fuente Asíncrona con Dobles Giros", "Progresión desde 2 clavas en una mano con dobles giros limpios hasta tus primeros Flashes y Qualifies estables con 4 mazas.", "Play PX3 Quantum"],
  ["clavas-y-mazas", false, "lanzamientos-bajo-pierna-y-espalda-clavas", "lanzar clava bajo la pierna espalda", "Lanzamientos Bajo la Pierna y Tras la Espalda con 3 Clavas", "Preparación de altura previa, inclinación del tronco y giro compacto de muñeca para clavar lanzamientos corporales sin perder la cascada.", "Zeekio Pegasus"],
  ["clavas-y-mazas", false, "rotacion-codo-vs-muneca-clavas-largas-cortas", "fisica rotacion clavas malabares", "Rotación desde el Codo vs Golpe de Muñeca en Clavas Largas y Cortas", "Física aplicada al momento de inercia: cómo ajustar tu mecánica al cambiar de clavas de cuerpo largo (Sirius) a cuerpo corto (Quantum/Delphin).", "Henrys Delphin"],
  ["clavas-y-mazas", false, "transportar-clavas-avion-bicicleta-sin-deformar", "llevar clavas malabares en avion", "Cómo Transportar Clavas en Bicicleta o Avión sin Deformarlas", "Normativa de equipaje de mano vs facturado para mazas de malabares en aerolíneas y trucos de estiba para evitar que el calor deforme los cuerpos.", "Play Props Tube Bag"],
  ["clavas-y-mazas", false, "que-es-combat-juggling-gladiators-reglas", "combat juggling gladiators reglas", "Combat Juggling (Gladiators): Reglas y Estrategias del Juego", "Cómo funciona el juego de combate amistoso con 3 clavas en convenciones de malabares: defensa, robos legales y postura móvil segura.", "Play Prima One-Piece"],

  // === CLUSTER 4: aros-y-platos-chinos (14 guides: 3 Day-1 + 11 Vault) ===
  ["aros-y-platos-chinos", true, "como-lanzar-aros-malabares-sin-rozaduras", "como hacer malabares con aros", "Cómo Sujetar y Lanzar Aros de Malabares sin Rozarte el Pulgar", "Técnica correcta de agarre ligero, giro de plano frontal y ángulo de salida alto para aprender la cascada de 3 aros sin lastimar la membrana del pulgar.", "Henrys Juggling Rings 32.5cm"],
  ["aros-y-platos-chinos", true, "como-hacer-girar-plato-chino-desde-cero", "como girar plato chino malabares", "Cómo Arrancar y Mantener Girando un Plato Chino desde Cero", "Domina el movimiento circular amplio inicial y el gesto fino de bloqueo en el centro del plato chino en menos de diez minutos.", "Juggle Dream Spinning Plate"],
  ["aros-y-platos-chinos", true, "primeros-trucos-plato-chino-lanzar-atrapar", "trucos con plato chino malabares", "Primeros Trucos con Plato Chino: Lanzar, Pasar Bajo la Pierna y Más", "Aprende a lanzar el plato chino al aire y volver a calzarlo en la varilla, cambiarlo de mano y pasarlo por debajo de la pierna sin que pierda giro.", "Henrys Spinning Plate"],
  ["aros-y-platos-chinos", false, "corregir-aros-que-giran-de-perfil-plano", "aros malabares giran torcidos", "Por Qué tus Aros se Giran de Perfil en el Aire (y Cómo Evitarlo)", "Cómo eliminar el temblor aerodinámico (wobble) añadiendo un ligero giro sobre su propio eje al soltar el aro con las yemas de los dedos.", "Play Juggling Rings 32cm"],
  ["aros-y-platos-chinos", false, "trucos-aros-pancakes-pulldowns-rodar-brazo", "trucos con aros malabares pancakes", "Trucos con Aros: Pancakes, Pulldowns y Rodamiento por el Brazo", "Saca todo el partido visual a 3 aros con lanzamientos horizontales (pancakes), capturas rápidas en cuello o cabeza y rodamientos sobre el antebrazo.", "Zeekio Classic Rings"],
  ["aros-y-platos-chinos", false, "apilar-recoger-4-y-5-aros-holster", "como hacer malabares con 5 aros", "Cómo Sujetar y Lanzar 4 y 5 Aros Limpiamente (Agarres y Holster)", "Cómo separar 3 aros en la mano de salida usando los dedos índice, medio y anular para evitar lanzamientos pegados al entrenar números con aros.", "Henrys Juggling Rings 32.5cm"],
  ["aros-y-platos-chinos", false, "entrenar-aros-aire-libre-efecto-vela", "malabares con aros con viento", "Cómo Compensar el Viento al Entrenar con Aros al Aire Libre", "Orientación corporal respecto a la brisa, ángulo de lanzamiento contra el viento y por qué el plano perpendicular reduce el efecto vela.", "Play Hollow Rings"],
  ["aros-y-platos-chinos", false, "bloqueo-punta-varilla-plato-chino", "centrar plato chino en el palo", "Del Giro en Borde al Bloqueo Central en la Punta del Plato Chino", "El momento exacto de velocidad acústica en el que debes detener el círculo grande de muñeca para que el plato salte suavemente al centro.", "Play Spinning Plate"],
  ["aros-y-platos-chinos", false, "mantener-2-y-3-platos-chinos-a-la-vez", "girar varios platos chinos a la vez", "Cómo Mantener 2 y 3 Platos Chinos Girando Simultáneamente", "Técnica de relevo con dos manos y transferencia a soportes verticales para montar un clásico número circense multiplato sin que ninguno caiga.", "Juggle Dream Spinning Plate"],
  ["aros-y-platos-chinos", false, "equilibrio-plato-chino-sobre-un-dedo", "girar plato chino en el dedo", "Cómo Pasar el Plato Chino de la Varilla a tu Dedo Índice", "Paso a paso del giro sobre la uña: velocidad necesaria, inclinación del dedo y cómo devolver el plato a la varilla antes de que se detenga.", "Henrys Spinning Plate"],
  ["aros-y-platos-chinos", false, "pases-en-pareja-con-platos-chinos", "trucos en pareja platos chinos", "Trucos y Pases en Pareja con Platos Chinos de Varilla a Varilla", "Cómo coordinar lanzamientos parabólicos suaves entre dos personas y atrapar el plato girando sobre la punta de la varilla compañera.", "Play Spinning Plate"],
  ["aros-y-platos-chinos", false, "actividades-platos-chinos-psicomotricidad-infantil", "platos chinos psicomotricidad ninos", "Platos Chinos en Educación Física: 6 Juegos de Psicomotricidad", "Dinámicas cooperativas de aula para trabajar paciencia, ritmo motor y postura en niños de 6 a 12 años usando platos flexibles seguros.", "Relaxdays Set Platos Chinos"],
  ["aros-y-platos-chinos", false, "enderezar-aros-polipropileno-combados", "como enderezar aros de malabares", "Cómo Enderezar Aros de Malabares Combados por el Transporte", "Método seguro con calor suave y peso plano durante 24 horas para devolver la planitud perfecta a aros de polipropileno doblados en la mochila.", "Henrys Juggling Rings 32.5cm"],
  ["aros-y-platos-chinos", false, "rutina-4-semanas-combinar-pelotas-aros-platos", "plan entrenamiento malabares combinado", "Plan de 4 Semanas para Combinar Pelotas, Aros y Platos Chinos", "Estructura de entrenamiento semanal que alterna precisión fina de pelotas, extensión de brazos con aros y equilibrio rítmico con plato chino.", "Zeekio Pro Juggling Kit"],

  // === CLUSTER 5: malabares-led-y-flow-arts (16 guides: 3 Day-1 + 13 Vault) ===
  ["malabares-led-y-flow-arts", true, "que-es-flow-arts-como-empezar-cariocas-poi", "como empezar con cariocas poi", "Qué es el Flow Arts y Cómo Empezar con Cariocas (Poi) sin Golpearte", "Guía inicial para dominar el giro lateral, relajar los hombros y aprender tus primeros círculos limpios con cariocas de tela o poi blandos.", "Juggle Dream Tail Poi"],
  ["malabares-led-y-flow-arts", true, "truco-3-beat-weave-cariocas-poi-tutorial", "3 beat weave cariocas poi tutorial", "El 3-Beat Weave (Trenzado de 3 Tiempos) con Cariocas Paso a Paso", "El truco icónico del poi explicado brazo por brazo: transición desde el 2-Beat Weave, cruce de muñecas y postura de torso para un trenzado fluido.", "Fun in Motion Spinballs LED Poi"],
  ["malabares-led-y-flow-arts", true, "planos-fundamentales-poi-wall-vs-wheel", "planos poi wall plane wheel plane", "Planos Fundamentales del Poi: Plano Mural (Wall) vs Rueda (Wheel)", "Por qué las cariocas se enredan al principio y cómo entrenar frente a una pared invisible para mantener giros paralelos y transiciones de 90°.", "Play Sock Poi"],
  ["malabares-led-y-flow-arts", false, "tiempo-y-direccion-cariocas-same-split-time", "same time split time poi cariocas", "Tiempo y Dirección en Cariocas: Same-Time, Split-Time y Opuestos", "Mapa visual de las 4 combinaciones de ritmo y sentido de giro que desbloquean el 80% de las transiciones del flow arts moderno.", "Juggle Dream Tail Poi"],
  ["malabares-led-y-flow-arts", false, "truco-2-beat-weave-y-reverse-weave-poi", "2 beat weave y reverse weave poi", "2-Beat Weave y Reverse Weave (Trenzado Hacia Atrás) con Poi", "Aprende el trenzado de dos tiempos hacia delante y cómo invertir el sentido de giro (reverse) para conectar bucles continuos sin detener el impulso.", "Fun in Motion Spinballs LED Poi"],
  ["malabares-led-y-flow-arts", false, "truco-mariposa-butterfly-y-thread-needle-poi", "truco mariposa butterfly poi", "La Mariposa (Butterfly) y Thread the Needle con Cariocas", "Cómo girar ambos poi en direcciones opuestas frente a tu torso manteniendo planos paralelos separados y añadir el cruce alterno de brazos.", "Play Sock Poi"],
  ["malabares-led-y-flow-arts", false, "flores-hibridos-antispin-inspin-poi", "flores antispin inspin poi", "Flores e Híbridos Básicos en Poi: Pétalos Inspin vs Antispin", "Diferencia geométrica entre girar la mano en el mismo sentido que el poi (inspin) o en sentido contrario (antispin de 4 pétalos) para efectos hipnóticos.", "UltraPoi OrbPoi"],
  ["malabares-led-y-flow-arts", false, "introduccion-contact-poi-stalls-pendulos", "contact poi stalls y pendulos", "Introducción al Contact Poi: Paradas (Stalls), Péndulos y Brazos", "Cómo detener el poi en el punto muerto superior o inferior sin rebote y aprovechar la energía gravitatoria para rodarlo sobre el antebrazo.", "UltraPoi OrbPoi"],
  ["malabares-led-y-flow-arts", false, "ajustar-largo-cordon-cariocas-poi", "largo ideal cuerda cariocas poi", "Cómo Ajustar el Largo Perfecto del Cordón de tus Cariocas", "Regla de medida mano-axila para giros rápidos frente a cordón corto para contact poi y lanzamientos, y cómo anudar sin deslizamiento.", "Flowtoys Podpoi v2"],
  ["malabares-led-y-flow-arts", false, "agarres-poi-finger-loops-vs-pomos-silicona", "agarres poi presillas vs pomos", "Agarres de Poi: Presillas de Dedos vs Pomos de Silicona (Pomgrips)", "Ventajas y límites de las presillas dobles de nylon frente a los pomos esféricos para sueltas, gunslingers y transiciones de contacto.", "UltraPoi OrbPoi"],
  ["malabares-led-y-flow-arts", false, "cuidar-baterias-li-ion-malabares-led", "cuidar baterias pelotas poi led", "Cómo Cuidar las Baterías Li-Ion de tus Pelotas, Poi y Clavas LED", "Buenas prácticas de carga USB, almacenamiento al 50–60% entre temporadas y protección frente a humedad para triplicar la vida útil de tus props LED.", "Fun in Motion Wes Peden Glow.0"],
  ["malabares-led-y-flow-arts", false, "fotografia-larga-exposicion-light-painting-malabares", "fotografia larga exposicion malabares led", "Fotografía de Larga Exposición (Light Painting) con Malabares LED", "Ajustes exactos de velocidad de obturación (2 a 6 s), ISO bajo, apertura f/8 y trípode para capturar trazas luminosas nítidas de cascadas y flores.", "UltraPoi HelixPoi"],
  ["malabares-led-y-flow-arts", false, "modos-rgb-estroboscopicos-trazas-aire", "modo estroboscopico pelotas poi led", "Cómo Usar Modos RGB Estroboscópicos para Crear Trazas en el Aire", "Por qué la frecuencia de parpadeo strobe dibuja puntos y cintas geométricas en movimiento rápido y qué paleta de color destaca mejor según el fondo.", "Fun in Motion Wes Peden Glow.0"],
  ["malabares-led-y-flow-arts", false, "introduccion-hoop-dance-aislaciones-escalator", "como empezar hoop dance trucos", "Iniciación al Hoop Dance: Aislaciones, Escalator y Manipulación", "Primeros trucos fuera de la cintura con un hula hoop ligero: ilusión de aro flotante (isolation), subida rápida por el cuerpo (escalator) y giros de mano.", "Play Polypro Hoop"],
  ["malabares-led-y-flow-arts", false, "seguridad-espacios-cerrados-radio-libre-poi", "practicar poi cariocas en casa", "Seguridad en Interiores: Cómo Calcular tu Radio Libre para Poi", "Cómo adaptar la longitud de cuerda y evitar lámparas, televisores o ventanas cuando practicas cariocas, bastones o pelotas LED dentro de casa.", "Play Sock Poi"],
  ["malabares-led-y-flow-arts", false, "diferencias-inercia-tail-poi-sock-poi-orb-poi", "diferencias tipos de poi inercia", "Tail Poi, Sock Poi y Contact Orb Poi: Cómo Cambia la Inercia", "Análisis físico del reparto de masa en el extremo frente al arrastre aerodinámico de las colas de tela y cómo afecta a tu velocidad de giro.", "Flowtoys Podpoi v2"],

  // === CLUSTER 6: flower-sticks-y-kendama (14 guides: 3 Day-1 + 11 Vault) ===
  ["flower-sticks-y-kendama", true, "como-empezar-flower-stick-tic-tac", "como jugar con flower stick", "Cómo Empezar con el Flower Stick: El Movimiento Base Tic-Tac", "Aprende el péndulo en el suelo (medio tic-tac) y la elevación en el aire golpeando por encima del centro de gravedad para dominar tu bastón flor.", "Juggle Dream Neo Flower Stick"],
  ["flower-sticks-y-kendama", true, "anatomia-kendama-agarres-ken-sara-grip", "como jugar kendama agarres partes", "Anatomía del Kendama y Agarres Básicos (Ken Grip vs Sara Grip)", "Conoce cada parte del kendama japonés (Ken, Sarado, Tama, Ozara, Kozara y Spike) y qué sujeción usar para clavar copas y equilibrios.", "Sweets Kendamas Prime Radar"],
  ["flower-sticks-y-kendama", true, "primeros-5-trucos-kendama-big-cup-spike", "primeros trucos kendama principiantes", "Los 5 Primeros Trucos de Kendama: Big Cup, Moshikame y Spike", "Progresión exacta para principiantes: Big Cup, Small Cup, Base Cup, el ritmo continuo Moshikame y el primer Pull-Up Spike con control de giro.", "Krom Kendama Pop"],
  ["flower-sticks-y-kendama", false, "truco-helicoptero-propeller-idle-flower-stick", "helicoptero propeller flower stick", "El Helicóptero (Propeller) y el Giro Ocioso (Idle) con Flower Stick", "Aprende a mantener el bastón flor rotando horizontalmente sobre una sola baqueta y controla la transición fluida desde el Tic-Tac vertical.", "Play Bravo Flower Stick"],
  ["flower-sticks-y-kendama", false, "tecnica-devil-stick-conico-vs-flower-stick", "diferencia tecnica devil stick flower stick", "Diferencia Técnica al Jugar con Devil Stick frente a Flower Stick", "Por qué el devil stick sin flecos gira el doble de rápido y cómo adaptar el ángulo de toque de tus baquetas cuando pasas de un bastón con flecos a uno cónico.", "Henrys Devil Stick"],
  ["flower-sticks-y-kendama", false, "limpiar-silicona-flower-stick-recuperar-agarre", "como limpiar flower stick silicona", "Cómo Limpiar la Silicona del Flower Stick y Recuperar el Agarre", "Truco casero con agua tibia y jabón neutro para eliminar el polvo y la grasa de las manos que hacen resbalar el bastón, sin dañar los flecos.", "Juggle Dream Neo Flower Stick"],
  ["flower-sticks-y-kendama", false, "secreto-rodillas-kendama-amortiguacion", "como amortiguar rodillas kendama", "El Secreto de las Rodillas en el Kendama: Por Qué la Muñeca No Basta", "Cómo sincronizar la flexión vertical de piernas en el ascenso y la caída de la tama para aterrizar trucos de precisión sin que la bola rebote fuera.", "Sweets Kendamas Prime Radar"],
  ["flower-sticks-y-kendama", false, "trucos-intermedios-kendama-airplane-lighthouse-lunar", "trucos kendama airplane lighthouse lunar", "Trucos Intermedios de Kendama: Airplane, Lighthouse y Lunar", "Guía detallada de los tres grandes pilares de equilibrio en kendama: control de péndulo en Airplane, postura recta en Lighthouse y ángulo en Lunar.", "Krom Kendama Pop"],
  ["flower-sticks-y-kendama", false, "cambiar-cuerda-kendama-longitud-zurdos-diestros", "como cambiar cuerda de kendama", "Cómo Cambiar la Cuerda del Kendama y Montarla para Zurdos", "Paso a paso del encordado con abalorio o rodamiento micro-bearing, ajuste de longitud por dedos (4 a 7 dedos) y configuración diestra o zurda.", "Kendama USA Kaizen"],
  ["flower-sticks-y-kendama", false, "fundamentos-yoyo-circense-sleeper-walk-dog", "trucos basicos yoyo sleeper", "Fundamentos del Yo-Yo Clásico: Sleeper, Walk the Dog y Rock the Baby", "Cómo lanzar un Sleeper recto de larga duración, ajustar la tensión de la cuerda y encadenar los 4 trucos clásicos más reconocidos.", "Henrys Lizard Yo-Yo"],
  ["flower-sticks-y-kendama", false, "yoyo-responsivo-2a-vs-no-responsivo-1a-bind", "yoyo responsivo vs no responsivo bind", "Yo-Yo Responsivo vs No Responsivo: Qué es el Bind y Cuál Elegir", "Diferencia mecánica del rodamiento estrecho frente al rodamiento ancho cóncavo y cuándo aprender la maniobra Bind para trucos avanzados de cuerda.", "Duncan Butterfly XT"],
  ["flower-sticks-y-kendama", false, "juegos-coordinacion-ritmica-flower-stick-talleres", "juegos flower stick talleres juveniles", "5 Juegos de Coordinación con Flower Stick para Talleres y Parques", "Dinámicas de relevo, lanzamientos sincronizados en pareja y retos cronometrados de Tic-Tac para sesiones grupales y escuelas de circo.", "Zeekio Flower Stick"],
  ["flower-sticks-y-kendama", false, "combinar-flower-stick-kendama-equilibrio-pies", "combinar kendama flower stick pies", "Cómo Combinar Flower Stick o Kendama con Trucos de Pies", "Ejercicios de pateo (kick-up) con bastón flor y equilibrio sobre un pie o tabla mientras clavas copas de kendama para multiplicar la dificultad.", "Play Bravo Flower Stick"],
  ["flower-sticks-y-kendama", false, "proteger-punta-spike-kendama-pegamento", "proteger punta spike kendama", "Cómo Proteger la Punta (Spike) del Kendama sin Alterar su Balance", "Técnica probada por jugadores de competición para sellar la fibra de la punta de madera con una capa mínima de cianoacrilato y evitar astillado.", "Sweets Kendamas Prime Radar"],

  // === CLUSTER 7: equilibrio-circense (18 guides: 3 Day-1 + 15 Vault) ===
  ["equilibrio-circense", true, "elegir-medida-rueda-monociclo-entrepierna", "como elegir tamano monociclo", "Cómo Elegir la Medida de Rueda del Monociclo según tu Entrepierna", "Tabla exacta de entrepierna en centímetros para acertar entre monociclo de 16, 20 o 24 pulgadas, más longitud ideal de bielas y recorte de tija.", "QU-AX Luxus 20"],
  ["equilibrio-circense", true, "aprender-montar-monociclo-7-etapas", "como aprender a andar en monociclo", "Cómo Aprender a Montar en Monociclo en 7 Etapas sin Miedo", "Progresión segura junto a una valla o pasamanos: reparto del 80% del peso en el sillín, mirada horizontal y primeros 10 metros sin apoyo.", "OnlyOne 20"],
  ["equilibrio-circense", true, "como-iniciarse-rola-bola-forma-segura", "como aprender rola bola equilibrio", "Cómo Iniciarse en la Rola Bola de Forma Segura Paso a Paso", "Elección de alfombra antideslizante, postura de pies abiertos, cómo subir sin resbalones y ejercicios previos antes de soltar tu apoyo lateral.", "Indo Board Original"],
  ["equilibrio-circense", false, "ajustar-altura-sillin-monociclo-regla-ombligo", "altura correcta sillin monociclo", "Cómo Ajustar la Altura Exacta del Sillín del Monociclo", "Por qué un sillín bajo agota tus cuádriceps en dos minutos: regla de la cadera/ombligo y ángulo de flexión de rodilla en el punto muerto inferior.", "QU-AX Luxus 20"],
  ["equilibrio-circense", false, "subir-al-monociclo-sin-apoyo-free-mount", "como subir al monociclo sin apoyo", "Cómo Subir al Monociclo sin Apoyo (Free Mount Estático y Atrás)", "Tutorial paso a paso del montaje estático bloqueando el pedal trasero con presión controlada y el salto suave hacia la vertical sin valla.", "QU-AX Luxus 20"],
  ["equilibrio-circense", false, "hacer-idling-monociclo-para-malabarear", "idling monociclo malabares", "Cómo Hacer Idling en Monociclo para Malabarear en el Sitio", "Domina el balanceo continuo adelante y atrás con un pie dominante abajo para mantenerte estable en un metro cuadrado mientras lanzas 3 pelotas o clavas.", "OnlyOne 20"],
  ["equilibrio-circense", false, "progresion-avanzada-rola-bola-malabares", "malabares encima de rola bola", "Progresión en Rola Bola: Sentadillas, Giros y Cascada de 3 Pelotas", "Cómo disociar el balanceo lateral de tobillos del tren superior para añadir sentadillas, 3 pelotas, clavas o platos chinos encima de la tabla.", "Juggle Dream Rola Bola"],
  ["equilibrio-circense", false, "como-tensar-slackline-entre-arboles-treewear", "como instalar tensar slackline", "Cómo Instalar y Tensar una Slackline con Protectores de Árbol", "Selección de troncos sanos de al menos 30 cm de diámetro, colocación obligatoria de treewear, altura de rodilla y bloqueo seguro de la carraca.", "Gibbon ClassicLine 15m"],
  ["equilibrio-circense", false, "primeros-pasos-slackline-postura-brazos", "como caminar en slackline principiantes", "Primeros Pasos en Slackline: Postura en Candelabro y Punto Fijo", "Por qué nunca debes mirar tus pies en la cinta: técnica de equilibrio de pie estático (10 s por pierna), brazos altos relajados y respiración fluida.", "Gibbon ClassicLine 15m"],
  ["equilibrio-circense", false, "combinar-slackline-con-malabares-eje-vertical", "hacer malabares sobre slackline", "Cómo Hacer Malabares sobre Slackline sin Perder tu Eje Vertical", "Ejercicios de transición con 1 y 2 pelotas sobre la cinta tensa para integrar el horizonte visual de la cascada con las correcciones del pie.", "Gibbon JibLine"],
  ["equilibrio-circense", false, "presion-neumatico-mantenimiento-monociclo", "mantenimiento monociclo presion rueda", "Mantenimiento del Monociclo: Presión PSI, Bielas y Pedales", "Cómo comprobar la presión ideal para pista interior o calle, identificar bielas izquierda/derecha (L/R) y evitar holguras en el eje cuadrado o ISIS.", "QU-AX Muni"],
  ["equilibrio-circense", false, "girar-esquivar-obstaculos-en-monociclo", "como girar en monociclo", "Cómo Girar con Fluidez en Monociclo: Caderas, Hombros y Radio", "Aprende a iniciar el giro desde la rotación de hombros y mirada hacia el interior de la curva sin forzar el equilibrio de las piernas.", "QU-AX Luxus 20"],
  ["equilibrio-circense", false, "entrenamiento-core-tobillos-equilibrio-circense", "ejercicios core equilibrio circo", "Entrenamiento de Core y Tobillos para Equilibrio Circense", "Rutina de 12 minutos de propiocepción, fortalecimiento de gemelos y estabilidad pélvica aplicable a monociclo, rola bola y slackline.", "Indo Board Original"],
  ["equilibrio-circense", false, "como-caer-seguro-monociclo-rola-bola-slackline", "como caer seguro monociclo slackline", "Cómo Caer de Forma Segura en Monociclo, Rola Bola y Slackline", "El reflejo de salir siempre de pie hacia delante o atrás soltando el equipo y qué protecciones de muñeca y espinilla recomiendan las escuelas.", "OnlyOne 20"],
  ["equilibrio-circense", false, "montar-doble-rodillo-rola-bola-avanzado", "rola bola doble rodillo avanzado", "Rola Bola Avanzada: Transición a Doble Rodillo y Equilibrio Cruzado", "Cuándo estás listo para añadir un segundo nivel de dificultad en tu rola bola, precauciones de altura y uso de colchonetas de seguridad.", "Juggle Dream Rola Bola"],
  ["equilibrio-circense", false, "beneficios-equilibrio-circense-otros-deportes", "beneficios slackline rola bola deportes", "Cómo el Equilibrio Circense Mejora tu Rendimiento en Surf y Esquí", "Transferencia directa de propiocepción dinámica, reacción de tobillos y control de centro de masas desde la rola bola y slackline a deportes de tabla.", "Indo Board Original"],
  ["equilibrio-circense", false, "trucos-basicos-trickline-saltos-slackline", "trucos basicos trickline slackline", "Primeros Trucos en Slackline: Rebotes, Giros 180° y Butt Bounce", "Cómo pasar de caminar en línea recta a rebotar con control en una cinta dinámica de 50 mm con altura y tensión ajustadas.", "Gibbon JibLine"],
  ["equilibrio-circense", false, "guia-practica-monociclo-urbano-seguridad", "monociclo en ciudad consejos", "Monociclo Urbano: Consejos de Seguridad, Carriles y Frenado", "Cómo controlar pendientes bajando la cadencia de pedaleo, leer aceras y bordillos y señalizar tu presencia al rodar con monociclo de 24 pulgadas.", "QU-AX Luxus 24"],

  // === CLUSTER 8: accesorios-y-manipulacion (18 guides: 3 Day-1 + 15 Vault) ===
  ["accesorios-y-manipulacion", true, "beneficios-cientificos-malabares-cerebro-neuroplasticidad", "beneficios malabares cerebro neuroplasticidad", "Beneficios Científicos de los Malabares en el Cerebro (Oxford)", "Qué descubrió la Universidad de Oxford sobre el aumento de materia gris y blanca tras entrenar malabares y cómo potencia memoria visual y foco.", "Zeekio Taylor Tries"],
  ["accesorios-y-manipulacion", true, "que-es-notacion-siteswap-como-leer-numeros", "que es siteswap malabares", "Qué es la Notación Siteswap y Cómo Leer Trucos con Números", "Aprende en 5 minutos el idioma matemático de los malabaristas: qué significa cada número (0 al 7), la regla del promedio y ejemplos como 441 y 531.", "Play MMX 67mm"],
  ["accesorios-y-manipulacion", true, "aprender-cascada-panuelos-malabares-camara-lenta", "aprender malabares con panuelos", "Cómo Aprender la Cascada con Pañuelos de Malabares en Cámara Lenta", "Por qué empezar con 3 pañuelos de tul de 60×60 cm elimina el estrés temporal y enseña el cruce correcto de brazos a niños, adultos y mayores.", "Juggle Dream Juggling Scarves 60cm"],
  ["accesorios-y-manipulacion", false, "malabares-vision-periferica-deportistas", "malabares vision periferica deporte", "Malabares para Deportistas: Visión Periférica y Tiempo de Reacción", "Cómo porteros de fútbol, tenistas, jugadores de pádel y artistas marciales usan rutinas de 3 pelotas para agilizar la coordinación óculo-manual.", "Speevers Xballs"],
  ["accesorios-y-manipulacion", false, "malabares-meditacion-activa-reducir-estres", "malabares antiestres meditacion activa", "Malabares como Meditación Activa (Flow State) contra el Estrés", "Por qué 10 minutos de cascada desconectan el ruido mental de pantallas obligando al cerebro a entrar en atención plena rítmica y presente.", "Higgins Brothers Pro 130g"],
  ["accesorios-y-manipulacion", false, "ejercicios-lateralidad-mano-no-dominante", "ejercicios mano no dominante malabares", "Ejercicios de Lateralidad y Mano No Dominante con 1 y 2 Pelotas", "Rutina específica de 8 minutos para igualar la precisión de tu mano izquierda o derecha y eliminar el sesgo que arruina tus patrones simétricos.", "Zeekio Taylor Tries"],
  ["accesorios-y-manipulacion", false, "juegos-malabares-educacion-fisica-colegios", "malabares educacion fisica primaria secundaria", "Unidad Didáctica de Malabares para Clases de Educación Física", "Secuencia de 6 sesiones progresivas con pañuelos, platos chinos y pelotas beanbag evaluable por logros personales para primaria y secundaria.", "Juggle Dream Juggling Scarves 60cm"],
  ["accesorios-y-manipulacion", false, "malabares-adultos-mayores-coordinacion", "malabares para adultos mayores", "Malabares Adaptados para Adultos Mayores: Coordinación y Vitalidad", "Cómo practicar sentado o de pie con pañuelos ligeros y pelotas blandas de gran visibilidad para estimular equilibrio, reflejos y plasticidad cerebral.", "Juggle Dream Juggling Scarves 60cm"],
  ["accesorios-y-manipulacion", false, "malabares-para-ninos-por-edades-guia", "malabares para ninos por edades", "Malabares para Niños de 4 a 12 Años: Qué Objeto Elegir por Edad", "Guía evolutiva para padres y docentes: pañuelos de 4 a 6 años, platos chinos y diábolo de 7 a 9, y pelotas/flower stick a partir de los 9 años.", "Duncan Juggling Balls"],
  ["accesorios-y-manipulacion", false, "los-10-siteswaps-3-pelotas-mas-adictivos", "mejores siteswaps 3 pelotas 441 531", "Los 10 Siteswaps de 3 Pelotas Más Adictivos (423, 441, 531 y Más)", "Listado graduado de diez patrones numéricos esenciales para salir de la cascada básica, explicando su ritmo y cómo enlazarlos en rutina.", "Play MMX 67mm"],
  ["accesorios-y-manipulacion", false, "que-significa-flash-vs-qualify-records-malabares", "flash vs qualify malabares", "Qué Significa Flash vs Qualify en Récords Mundiales de Malabares", "Criterios oficiales de la IJA y WJF para validar un intento: N capturas (Flash) frente a 2×N capturas limpias (Qualify) y cómo registrarlo.", "Zeekio Taylor Tries"],
  ["accesorios-y-manipulacion", false, "historia-malabares-egipto-circo-moderno", "historia de los malabares circo", "Historia de los Malabares: Del Antiguo Egipto al Circo Moderno", "Desde las pinturas de Beni Hasan (1994 a. C.) hasta los juglares medievales, Enrico Rastelli, Paul Cinquevalli y la revolución matemática del Siteswap.", "Henrys Pirouette"],
  ["accesorios-y-manipulacion", false, "superar-mesetas-estancamiento-truco-nuevo", "superar estancamiento malabares", "Cómo Superar Bloqueos y Mesetas al Aprender un Truco Nuevo", "Técnicas de aprendizaje motor (práctica espaciada, variación de ritmo y grabación a 60 fps) para romper el estancamiento en 4 pelotas o Mills Mess.", "Speevers Xballs"],
  ["accesorios-y-manipulacion", false, "calentamiento-articular-munecas-hombros-malabaristas", "calentamiento munecas hombros malabares", "Calentamiento Articular de 5 Minutos para Malabaristas", "Movilidad específica de muñecas, flexores de antebrazo, codos, cuello y escápulas para prevenir tendinitis durante sesiones intensivas con clavas o diábolo.", "Henrys Loop"],
  ["accesorios-y-manipulacion", false, "fundamentos-manipulacion-3-cajas-puros-cigar-boxes", "como hacer trucos cigar boxes", "Fundamentos de Manipulación con 3 Cajas de Puros (Cigar Boxes)", "Aprende el cambio central de caja, el giro limpio de 180 grados y el primer takeout manteniendo la presión lateral constante entre las manos.", "Henrys Cigar Boxes"],
  ["accesorios-y-manipulacion", false, "tecnica-basica-manipulacion-sombrero-hat-juggling", "como hacer hat juggling sombrero", "Técnica Básica de Manipulación de Sombrero: Tumbles y Giros", "Cómo lanzar el sombrero bombín con giro desde el ala, rodar la corona sobre brazos y pecho y encadenar caídas limpias a la cabeza.", "Juggle Dream Manipulation Hat"],
  ["accesorios-y-manipulacion", false, "toques-basicos-footbag-hacky-sack-stalls", "trucos basicos footbag hacky sack", "Cómo Dominar los Toques Básicos de Footbag (Hacky Sack)", "Aprende el inside kick, toe stall (parada en puntera), inside stall y el primer clipper para entrenar agilidad de pies en cualquier plaza.", "Dirtbag Footbag"],
  ["accesorios-y-manipulacion", false, "glosario-completo-malabarista-circo-espanol", "glosario terminos malabares circo", "Glosario Completo del Malabarista: Más de 60 Términos Técnicos", "Diccionario práctico español-inglés con todos los conceptos que encontrarás en tutoriales: Cascade, Multiplex, Vertax, Passing, Stall, Qualify y más.", "Zeekio Pro Juggling Kit"],
];

// Verify counts before assembling
if (TOP_RANKINGS.length !== 16) throw new Error(`TOP_RANKINGS=${TOP_RANKINGS.length}`);
if (SINGLE_PRODUCTS.length !== 64) throw new Error(`SINGLE_PRODUCTS=${SINGLE_PRODUCTS.length}`);
if (PRODUCT_TYPES.length !== 32) throw new Error(`PRODUCT_TYPES=${PRODUCT_TYPES.length}`);
if (BRANDS.length !== 12) throw new Error(`BRANDS=${BRANDS.length}`);
if (VS_COMPARISONS.length !== 16) throw new Error(`VS_COMPARISONS=${VS_COMPARISONS.length}`);
if (INFO_RAW.length !== 140) throw new Error(`INFO_RAW=${INFO_RAW.length}`);

// Assemble transactional items
const txDay1 = [];
const txVault = [];

for (const item of TOP_RANKINGS) {
  txDay1.push({
    ...item,
    type: "transactional",
    transactionalSubtype: "top-ranking",
    searchIntentSummary: `Comparativa comercial ranking de ${item.primaryKeyword} con modelos reales en Amazon.`,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: true,
    seoStatus: "indexed",
    releaseAt: LAUNCH_DATE,
  });
}

for (const item of SINGLE_PRODUCTS) {
  const rec = {
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    title: item.title,
    metaDescription: item.metaDescription,
    amazonBrandsModels: item.amazonBrandsModels,
    type: "transactional",
    transactionalSubtype: "single-product",
    searchIntentSummary: `Análisis profundo de modelo específico ${item.primaryKeyword} disponible en Amazon.`,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: Boolean(item.flagshipImage),
    uniqueVisualBrief: item.flagshipImage ? item.uniqueVisualBrief : null,
    seoStatus: item.day1 ? "indexed" : "vault",
    releaseAt: item.day1 ? LAUNCH_DATE : "",
  };
  if (item.day1) txDay1.push(rec);
  else txVault.push(rec);
}

for (const item of PRODUCT_TYPES) {
  txVault.push({
    ...item,
    type: "transactional",
    transactionalSubtype: "product-type",
    searchIntentSummary: `Guía comercial especializada por tipo de producto: ${item.primaryKeyword}.`,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: false,
    uniqueVisualBrief: null,
    seoStatus: "vault",
    releaseAt: "",
  });
}

for (const item of BRANDS) {
  txVault.push({
    ...item,
    type: "transactional",
    transactionalSubtype: "brand",
    searchIntentSummary: `Análisis comercial de marca y gamas reales en Amazon: ${item.primaryKeyword}.`,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: false,
    uniqueVisualBrief: null,
    seoStatus: "vault",
    releaseAt: "",
  });
}

for (const item of VS_COMPARISONS) {
  txVault.push({
    ...item,
    type: "transactional",
    transactionalSubtype: "vs-comparison",
    searchIntentSummary: `Comparativa directa cara a cara para decisión de compra: ${item.primaryKeyword}.`,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: false,
    uniqueVisualBrief: null,
    seoStatus: "vault",
    releaseAt: "",
  });
}

// Assemble informational items
const infoDay1 = [];
const infoVault = [];

for (const [cluster, day1, slug, primaryKeyword, title, metaDescription, sampleModel] of INFO_RAW) {
  const rec = {
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: [primaryKeyword, `${cluster.replace(/-/g, " ")} guia`, "tecnica malabares paso a paso"],
    title,
    metaDescription,
    amazonBrandsModels: [sampleModel],
    type: "informational",
    transactionalSubtype: null,
    searchIntentSummary: `Guía educativa y práctica en español sobre ${primaryKeyword}.`,
    minWords: 850,
    targetWords: "900-1300",
    requiresImage: false,
    uniqueVisualBrief: null,
    seoStatus: day1 ? "indexed" : "vault",
    releaseAt: day1 ? LAUNCH_DATE : "",
  };
  if (day1) infoDay1.push(rec);
  else infoVault.push(rec);
}

// Verify Day-1 split: 32 TX + 24 INFO = 56 (7 per cluster)
if (txDay1.length !== 32) throw new Error(`txDay1=${txDay1.length}, expected 32`);
if (infoDay1.length !== 24) throw new Error(`infoDay1=${infoDay1.length}, expected 24`);
if (txVault.length !== 108) throw new Error(`txVault=${txVault.length}, expected 108`);
if (infoVault.length !== 116) throw new Error(`infoVault=${infoVault.length}, expected 116`);

// Round-Robin scheduling of the 224 Vault items over 120 days (56 per 30-day cycle = 20%/mo)
// Every 30-day cycle: days 7, 14, 21, 28 release 1 item; other 26 days release 2 items => 26*2 + 4*1 = 56/cycle * 4 = 224
const vaultSlots = [];
for (let dayOffset = 1; dayOffset <= 120; dayOffset++) {
  const dayInCycle = ((dayOffset - 1) % 30) + 1;
  const count = dayInCycle === 7 || dayInCycle === 14 || dayInCycle === 21 || dayInCycle === 28 ? 1 : 2;
  vaultSlots.push({ date: addDays(LAUNCH_DATE, dayOffset), count });
}

// Bucket remaining vault items by cluster & type for strict round-robin without same-cluster day collision
const txByCluster = new Map(CLUSTERS.map((c) => [c, []]));
const infoByCluster = new Map(CLUSTERS.map((c) => [c, []]));
for (const item of txVault) txByCluster.get(item.cluster).push(item);
for (const item of infoVault) infoByCluster.get(item.cluster).push(item);

const scheduledVault = [];
let cCursor = 0;

function pickNextItem(preferType, forbiddenClusters) {
  const tryType = (t) => {
    const map = t === "transactional" ? txByCluster : infoByCluster;
    // Choose cluster with largest remaining pool not in forbiddenClusters (rotating via cCursor)
    let bestC = null;
    let bestLen = 0;
    for (let i = 0; i < CLUSTERS.length; i++) {
      const c = CLUSTERS[(cCursor + i) % CLUSTERS.length];
      if (forbiddenClusters.has(c)) continue;
      const len = map.get(c).length;
      if (len > bestLen) {
        bestLen = len;
        bestC = c;
      }
    }
    if (!bestC) return null;
    cCursor = (CLUSTERS.indexOf(bestC) + 1) % CLUSTERS.length;
    return map.get(bestC).shift();
  };

  return (
    tryType(preferType) ||
    tryType(preferType === "transactional" ? "informational" : "transactional")
  );
}

let toggle = 0;
for (const slot of vaultSlots) {
  const usedClustersToday = new Set();
  for (let k = 0; k < slot.count; k++) {
    const prefer = (toggle++ % 2 === 0) ? "transactional" : "informational";
    const picked = pickNextItem(prefer, usedClustersToday);
    if (!picked) throw new Error(`Ran out of vault items on ${slot.date}`);
    usedClustersToday.add(picked.cluster);
    picked.releaseAt = slot.date;
    scheduledVault.push(picked);
  }
}

if (scheduledVault.length !== 224) {
  throw new Error(`Scheduled vault count=${scheduledVault.length}, expected 224`);
}

// Combine all 280 items: Day-1 (images first, then rest of Day-1) followed by chronological Vault
const day1All = [
  ...txDay1.filter((x) => x.requiresImage),
  ...txDay1.filter((x) => !x.requiresImage),
  ...infoDay1,
];
const allItems = [...day1All, ...scheduledVault];

// Assign IDs and safe relatedClusterSlugs (STRICTLY pointing only to items with releaseAt <= own releaseAt)
const day1ByCluster = new Map(CLUSTERS.map((c) => [c, []]));
for (const x of day1All) day1ByCluster.get(x.cluster).push(x.slug);

const finalPlan = allItems.map((item, idx) => {
  const pool = day1ByCluster.get(item.cluster).filter((s) => s !== item.slug);
  // Add up to 4 safe Day-1 pillars from same cluster (guaranteed releaseAt <= item.releaseAt)
  const relatedClusterSlugs = pool.slice(0, 4);
  return {
    id: idx + 1,
    type: item.type,
    transactionalSubtype: item.transactionalSubtype,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs,
    amazonBrandsModels: item.amazonBrandsModels,
    minWords: item.minWords,
    targetWords: item.targetWords,
    requiresImage: item.requiresImage,
    uniqueVisualBrief: item.uniqueVisualBrief ?? null,
    seoStatus: item.seoStatus,
    releaseAt: item.releaseAt,
    status: "pending",
  };
});

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
const compact = "[\n" + finalPlan.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n";
fs.writeFileSync(OUT_PATH, compact, "utf8");
console.log(`Generated data/seo-plan.json with ${finalPlan.length} entries.`);
