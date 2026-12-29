export const SITE_DOMAIN = "MiMalabar.top";
export const SITE_NAME = "MiMalabar.top";
export const SITE_URL = "https://mimalabar.top";
export const SITE_TAGLINE =
  "Plataforma de Malabares, Artes Circenses, Selector de Material y Progreso de Práctica";
export const LAUNCH_DATE_ISO = "2026-12-29";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialSite: "https://charlielingan.com",
} as const;

export interface ClusterDefinition {
  id: string;
  name: string;
  shortName: string;
  description: string;
  accent: string;
  icon: string;
}

export const CLUSTERS: ClusterDefinition[] = [
  {
    id: "pelotas-de-malabares",
    name: "Pelotas de Malabares y Contacto",
    shortName: "Pelotas",
    description:
      "Rankings, análisis y técnicas de pelotas beanbag de mijo, híbridas rusas de silicona líquida, escenario, rebote y esferas acrílicas de contact juggling: Zeekio, Higgins Brothers, Play MMX/Sil-X, Speevers y Juggle Dream.",
    accent: "#c8101a",
    icon: "🔴",
  },
  {
    id: "diabolos",
    name: "Diábolos, Palos y Cuerdas",
    shortName: "Diábolos",
    description:
      "Comparativas y guías de diábolos de triple rodamiento y eje fijo, baquetas de fibra de vidrio o carbono y cuerdas de alta fricción: Juggle Dream Cyclone Quartz V2, Sundia Shining, Henrys Circus/Vision y Mister Babache.",
    accent: "#0a2a9c",
    icon: "🪀",
  },
  {
    id: "clavas-y-mazas",
    name: "Clavas y Mazas de Malabares",
    shortName: "Clavas y Mazas",
    description:
      "Clavas de una pieza irrompibles y multipieza modulares para solo, giro rápido y passing en pareja: Henrys Pirouette, Loop, Delphin, Play PX3 Sirius/Quantum, PX4, Prima, Juggle Dream Air y Zeekio Pegasus.",
    accent: "#7a4a00",
    icon: "🎳",
  },
  {
    id: "aros-y-platos-chinos",
    name: "Aros y Platos Chinos",
    shortName: "Aros y Platos",
    description:
      "Aros de polipropileno de 24, 32 y 40 cm para escenario o viento y platos chinos flexibles y rígidos con varillas de madera o fibra: Henrys, Play Juggling, Zeekio, Juggle Dream, Mister Babache y Higgins Brothers.",
    accent: "#c8101a",
    icon: "⭕",
  },
  {
    id: "malabares-led-y-flow-arts",
    name: "Malabares LED, Cariocas (Poi) y Flow Arts",
    shortName: "LED y Poi",
    description:
      "Pelotas y clavas LED recargables USB, cariocas con cola, sock poi, contact poi y poi LED RGB para espectáculos nocturnos: Wes Peden Glow.0, Spinballs, UltraPoi OrbPoi, Flowtoys Podpoi y Speevers Glow.",
    accent: "#0a2a9c",
    icon: "✨",
  },
  {
    id: "flower-sticks-y-kendama",
    name: "Flower Sticks, Kendama y Destreza",
    shortName: "Flower Stick y Kendama",
    description:
      "Bastones flor de silicona y devil sticks cónicos, kendamas japoneses de madera homologados y yo-yos circenses: Juggle Dream Neo, Play Bravo, Henrys Lizard, Sweets Kendamas, Krom Pop y Kendama USA.",
    accent: "#7a4a00",
    icon: "🎋",
  },
  {
    id: "equilibrio-circense",
    name: "Equilibrio Circense: Monociclos, Rola Bola y Slackline",
    shortName: "Equilibrio Circense",
    description:
      "Monociclos de 16, 20 y 24 pulgadas, tablas rola bola de equilibrio sobre rodillo y cintas slackline para entrenar eje corporal y combinar con malabares: QU-AX Luxus, OnlyOne, Indo Board y Gibbon ClassicLine.",
    accent: "#100d0c",
    icon: "⚖️",
  },
  {
    id: "accesorios-y-manipulacion",
    name: "Pañuelos, Manipulación Clásica y Accesorios",
    shortName: "Accesorios y Pañuelos",
    description:
      "Pañuelos de caída lenta para educación física y terapia, cajas de puros, sombreros pesados de manipulación, footbags, bolsas portaclavas, Siteswap, neurociencia y rutinas de entrenamiento.",
    accent: "#c8101a",
    icon: "🎩",
  },
];

export function getClusterById(id: string): ClusterDefinition | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
