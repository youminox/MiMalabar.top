import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description: `Declaración de cumplimiento del Programa de Afiliados de Amazon España y Amazon Estados Unidos/Latinoamérica en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-5 sm:p-12 break-words">
        <h1 className="ravel-h text-4xl sm:text-5xl">Aviso de Afiliados de Amazon.</h1>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          (domiciliado en {LEGAL_OWNER.address}, correo electrónico{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ), participa en el Programa de Afiliados de Amazon EU (Amazon.es) y en el Programa de
          Afiliados de Amazon Services LLC (Amazon.com).
        </p>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          <strong>
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras
            adscritas que cumplen los requisitos aplicables.
          </strong>{" "}
          Los precios y la disponibilidad de los productos mostrados son orientativos y pueden
          cambiar en cualquier momento; el precio y las condiciones finales vigentes son los que
          aparecen en el sitio oficial de Amazon en el momento de la compra.
        </p>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          Comprar a través de nuestros enlaces marcados con <code>rel=&quot;nofollow sponsored&quot;</code>{" "}
          no supone ningún recargo ni coste adicional para el usuario y nos ayuda a mantener las
          herramientas gratuitas y guías actualizadas. Amazon y el logotipo de Amazon son marcas
          comerciales de Amazon.com, Inc. o sus afiliados.
        </p>
      </div>
      </div>
    </section>
  );
}
