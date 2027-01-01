import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description: `Política de privacidad, tratamiento de datos, cookies, Google AdSense y chat en línea de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-5 sm:p-12 break-words">
        <h1 className="ravel-h text-4xl sm:text-5xl">Política de Privacidad.</h1>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          El responsable del sitio web <strong>{SITE_DOMAIN}</strong> es{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>
          , con domicilio en {LEGAL_OWNER.address} y correo electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#0a2a9c] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <h2 className="ravel-h pt-2 text-2xl">1. Datos recopilados y almacenamiento local.</h2>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          Nuestro Registro de Progreso de Práctica guarda tus récords de capturas exclusivamente en
          el almacenamiento local (<code>localStorage</code>) de tu navegador; no enviamos ni
          vendemos tus marcas personales a terceros. Cuando utilizas el chat de asesoría en línea,
          registramos únicamente el texto de la consulta y un identificador anónimo de sesión para
          mejorar la respuesta técnica y ofrecer soporte desde nuestro panel editorial.
        </p>
        <h2 className="ravel-h pt-2 text-2xl">2. Publicidad (Google AdSense) y enlaces a Amazon.</h2>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          {SITE_DOMAIN} utiliza Google AdSense para mostrar anuncios relevantes y enlaces de
          afiliado hacia Amazon.es y Amazon.com. Google y sus socios pueden utilizar cookies para
          mostrar anuncios basados en visitas anteriores. Puedes configurar o desactivar la
          personalización de anuncios desde la configuración de tu cuenta de Google o mediante las
          opciones de tu navegador.
        </p>
        <h2 className="ravel-h pt-2 text-2xl">3. Derechos del usuario.</h2>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          Puedes solicitar el acceso, rectificación o eliminación de cualquier consulta enviada por
          correo o chat escribiendo a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
      </div>
    </section>
  );
}
