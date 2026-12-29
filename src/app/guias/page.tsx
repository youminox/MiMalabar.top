import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Malabares`,
  description: `Índice completo de rankings, análisis de productos en Amazon y tutoriales de técnica circense activos en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default async function GuiasPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const currentPage = Math.max(1, Number(sp?.page) || 1);
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Todas las guías y comparativas."
      description="Explora todas las comparativas de equipo de malabares en Amazon y las guías paso a paso de técnica, coordinación y Siteswap actualmente publicadas."
      articles={articles}
      basePath="/guias/"
      currentPage={currentPage}
      pageSize={24}
    />
  );
}
