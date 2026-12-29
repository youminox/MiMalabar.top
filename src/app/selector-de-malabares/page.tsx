import type { Metadata } from "next";
import JugglingMaterialSelector from "@/components/JugglingMaterialSelector";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Selector Interactivo de Material de Malabares y Circo",
  description:
    "Encuentra tus pelotas de malabares, diábolo, clavas, aros, platos chinos, poi LED, flower stick, kendama o monociclo ideal según tu nivel, mano, estatura y presupuesto.",
  alternates: { canonical: `${SITE_URL}/selector-de-malabares/` },
};

export default function SelectorDeMalabaresPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap">
        <JugglingMaterialSelector publishedSlugs={publishedSlugs} />
      </div>
    </section>
  );
}
