import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio — ${SITE_DOMAIN}`,
  description: `Índice HTML completo de herramientas, disciplinas y artículos activos actualmente publicados en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap space-y-10">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Índice HTML Rastreado
          </span>
          <h1
            className="mt-4 font-black tracking-[-0.05em] text-white"
            style={{ fontSize: "clamp(34px, 5vw, 62px)", lineHeight: 0.94 }}
          >
            Mapa del sitio.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#ece0d8]/80">
            Acceso directo a todas las páginas clave, herramientas interactivas, categorías y{" "}
            {published.length} artículos publicados actualmente en {SITE_DOMAIN}.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-6">
            <h2 className="ravel-h text-2xl">Páginas y herramientas principales.</h2>
            <ul className="mt-4 space-y-2 text-sm font-bold text-[#100d0c]">
              <li><Link href="/" className="hover:text-[#c8101a]">Inicio ({SITE_DOMAIN})</Link></li>
              <li><Link href="/selector-de-malabares/" className="hover:text-[#c8101a]">Selector Interactivo de Materiales</Link></li>
              <li><Link href="/progreso-de-practica/" className="hover:text-[#c8101a]">Registro de Progreso y Validador Siteswap</Link></li>
              <li><Link href="/guias/" className="hover:text-[#c8101a]">Todas las Guías y Comparativas</Link></li>
              <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#c8101a]">Propietario Legal (CARLOS EDEN LINGAN BORJA)</Link></li>
              <li><Link href="/sobre-nosotros/" className="hover:text-[#c8101a]">Sobre Nosotros y Metodología Editorial</Link></li>
              <li><Link href="/aviso-afiliados-amazon/" className="hover:text-[#c8101a]">Aviso de Afiliados de Amazon</Link></li>
              <li><Link href="/politica-de-privacidad/" className="hover:text-[#c8101a]">Política de Privacidad</Link></li>
              <li><Link href="/terminos-y-condiciones/" className="hover:text-[#c8101a]">Términos y Condiciones</Link></li>
              <li><Link href="/aviso-legal/" className="hover:text-[#c8101a]">Aviso Legal y Contacto</Link></li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#100d0c]/15 bg-white p-6">
            <h2 className="ravel-h text-2xl">Disciplinas y categorías.</h2>
            <ul className="mt-4 space-y-2 text-sm font-bold text-[#100d0c]">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#c8101a]">
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          {CLUSTERS.map((c) => {
            const list = published.filter((a) => a.cluster === c.id);
            if (list.length === 0) return null;
            return (
              <div key={c.id} className="rounded-3xl border border-[#100d0c]/15 bg-white p-6">
                <h2 className="ravel-h text-2xl">
                  {c.icon} {c.name} ({list.length})
                </h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((art) => (
                    <li key={art.slug}>
                      <Link
                        href={`/${art.slug}/`}
                        className="text-sm font-semibold text-[#100d0c]/85 hover:text-[#c8101a]"
                      >
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
