import type { Metadata } from "next";
import PracticeProgressTracker from "@/components/PracticeProgressTracker";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Registro de Progreso de Práctica y Validador Siteswap",
  description:
    "Registra tus récords de capturas, Flashes y Qualifies en malabares, entrena con cronómetro y cadencia BPM y valida secuencias matemáticas Siteswap al instante.",
  alternates: { canonical: `${SITE_URL}/progreso-de-practica/` },
};

export default function ProgresoDePracticaPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap">
        <PracticeProgressTracker />
      </div>
    </section>
  );
}
