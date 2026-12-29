import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description: `Cómo investigamos, medimos y evaluamos pelotas de malabares, diábolos, clavas, aros, platos chinos y accesorios circenses en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Metodología Editorial E-E-A-T
          </span>
          <h1
            className="mt-4 font-black tracking-[-0.05em] text-white"
            style={{ fontSize: "clamp(34px, 5vw, 60px)", lineHeight: 0.94 }}
          >
            Sobre nosotros y cómo evaluamos cada equipo.
          </h1>
          <p className="mt-4 text-base text-[#ece0d8]/80">
            {SITE_DOMAIN} es una publicación independiente en español dedicada a los malabares y las
            artes circenses, propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-white underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}).
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 sm:p-10">
          <h2 className="ravel-h text-3xl">1. Criterios técnicos reales, nunca fichas vacías.</h2>
          <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
            Cada producto evaluado en {SITE_DOMAIN} se analiza según parámetros que realmente
            afectan a tu técnica: peso exacto en gramos y tolerancia entre unidades de un mismo set,
            diámetro o longitud en milímetros, tipo de relleno (mijo, semillas, silicona líquida o
            plástico), durabilidad de costuras, tipo de eje en diábolos (fijo vs triple rodamiento),
            flexibilidad de mangos en clavas y disponibilidad real en Amazon España y USA/Latam.
          </p>

          <h2 className="ravel-h text-3xl">2. Independencia editorial y financiación transparente.</h2>
          <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
            Ninguna marca paga por aparecer primero en nuestros rankings. Nos financiamos mediante
            publicidad de Google AdSense y comisiones del Programa de Afiliados de Amazon cuando el
            lector decide adquirir un producto a través de nuestros enlaces directos. Señalamos
            siempre tanto los puntos fuertes como las limitaciones reales de cada modelo.
          </p>

          <h2 className="ravel-h text-3xl">3. Contacto y correcciones.</h2>
          <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
            Si detectas una actualización en un modelo de fabricante o deseas proponer una guía
            técnica, escríbenos a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
