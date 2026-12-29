import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  return CLUSTERS.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cluster = getClusterById(slug);
  if (!cluster) return { title: "Categoría no encontrada", robots: { index: false, follow: false } };

  const canonical = `${SITE_URL}/categoria/${cluster.id}/`;
  return {
    title: `${cluster.name} — Guías y Comparativas`,
    description: cluster.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: canonical,
      title: cluster.name,
      description: cluster.description,
    },
  };
}

export default async function ClusterPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const cluster = getClusterById(slug);
  if (!cluster) notFound();

  const currentPage = Math.max(1, Number(sp?.page) || 1);
  const articles = getPublishedArticlesByCluster(cluster.id);

  return (
    <ClusterHubView
      cluster={cluster}
      title={`${cluster.name}.`}
      description={cluster.description}
      articles={articles}
      basePath={`/categoria/${cluster.id}/`}
      currentPage={currentPage}
      pageSize={24}
    />
  );
}
