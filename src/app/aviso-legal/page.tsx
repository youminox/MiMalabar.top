import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description: `Datos identificativos del titular legal y vías de contacto oficial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-5 sm:p-12 break-words">
        <h1 className="ravel-h text-4xl sm:text-5xl">Aviso Legal y Contacto.</h1>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          En cumplimiento de las obligaciones de transparencia editorial e identificación del
          prestador de servicios de la sociedad de la información, se informa que el sitio web{" "}
          <strong>{SITE_DOMAIN}</strong> es titularidad de:
        </p>
        <ul className="space-y-2 rounded-2xl bg-[#f5ede7] p-5 text-sm font-bold text-[#100d0c]">
          <li>
            Titular legal:{" "}
            <Link href="/carlos-eden-lingan-borja/" className="text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>
          </li>
          <li>Domicilio: {LEGAL_OWNER.address}</li>
          <li>
            Correo electrónico:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0a2a9c] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
          <li>Dominio: {SITE_URL}</li>
        </ul>
        <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
          Para cualquier consulta sobre los artículos, derechos de autor, protección de datos o
          colaboraciones editoriales, puedes escribir directamente a{" "}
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
