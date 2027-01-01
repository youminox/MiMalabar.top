import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones — ${SITE_DOMAIN}`,
  description: `Condiciones de uso del contenido editorial, herramientas interactivas y enlaces de afiliado de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosCondicionesPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-5 sm:p-12 break-words">
        <h1 className="ravel-h text-4xl sm:text-5xl">Términos y Condiciones.</h1>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          El acceso y navegación por <strong>{SITE_DOMAIN}</strong>, titularidad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          ({LEGAL_OWNER.address}, contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ), implica la aceptación de estos términos de uso.
        </p>
        <h2 className="ravel-h pt-2 text-2xl">1. Finalidad informativa y seguridad en la práctica.</h2>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          Las guías de malabares, monociclo, rola bola, slackline y artes circenses tienen carácter
          estrictamente educativo e informativo. Cada usuario es responsable de practicar en un
          espacio despejado, emplear protecciones adecuadas en disciplinas de equilibrio y revisar
          el estado de su material antes de cada sesión.
        </p>
        <h2 className="ravel-h pt-2 text-2xl">2. Propiedad intelectual y enlaces externos.</h2>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          Todos los textos, herramientas interactivas, código y gráficos originales de{" "}
          {SITE_DOMAIN} están protegidos por derechos de autor. Los pedidos, garantías, envíos y
          devoluciones realizados en Amazon se rigen íntegramente por las condiciones de Amazon EU
          o Amazon Services LLC.
        </p>
      </div>
      </div>
    </section>
  );
}
