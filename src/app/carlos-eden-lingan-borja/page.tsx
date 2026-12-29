import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${LEGAL_OWNER.name} (${LEGAL_OWNER.shortName}) — Propietario y Fundador`,
  description: `Perfil oficial y declaración de titularidad de ${LEGAL_OWNER.name} (${LEGAL_OWNER.shortName}), fundador y responsable editorial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    title: `${LEGAL_OWNER.name} — Propietario de ${SITE_DOMAIN}`,
    description: `Responsable editorial y fundador de ${SITE_DOMAIN}, plataforma independiente de malabares y habilidades circenses.`,
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: LEGAL_OWNER.shortName,
      email: `mailto:${LEGAL_OWNER.email}`,
      homeLocation: {
        "@type": "Place",
        name: LEGAL_OWNER.address,
      },
      url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      sameAs: [LEGAL_OWNER.officialSite],
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
        <div className="wrap max-w-4xl space-y-10">
          <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
            <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Propietario Legal y Responsable Editorial
            </span>
            <h1
              className="mt-5 font-black tracking-[-0.05em] text-white"
              style={{ fontSize: "clamp(34px, 5.2vw, 62px)", lineHeight: 0.94 }}
            >
              {LEGAL_OWNER.name}.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#ece0d8]/82">
              Fundador, propietario legal y responsable editorial de <strong>{SITE_DOMAIN}</strong>,
              con domicilio en {LEGAL_OWNER.address}. Esta página acredita con total transparencia la
              titularidad, autoría y compromiso editorial del proyecto ante nuestros lectores,
              Google AdSense y el Programa de Afiliados de Amazon.
            </p>
          </header>

          <div className="space-y-8 rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 shadow-sm sm:p-10">
            <section className="space-y-4">
              <h2 className="ravel-h text-3xl sm:text-4xl">
                Por qué creé {SITE_DOMAIN}: la visión editorial de Charlie Lingan.
              </h2>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Empezar en los malabares o evolucionar hacia disciplinas circenses como el diábolo
                de triple rodamiento, las clavas de passing o los aros de escenario suele venir
                acompañado de compras frustrantes: pelotas demasiado ligeras que rebotan sin control,
                diábolos de plástico desequilibrados o clavas rígidas que golpean las manos. Creé{" "}
                <strong>{SITE_DOMAIN}</strong> con un propósito muy concreto: ayudar a principiantes,
                aficionados, educadores y artistas hispanohablantes a resolver sus dudas técnicas y
                elegir material calibrado mediante guías claras y comparativas honestas.
              </p>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Junto al análisis real de marcas referentes en Amazon como Zeekio, Henrys, Play
                Juggling, Juggle Dream, Higgins Brothers, Sundia y Mister Babache, hemos creado dos
                herramientas gratuitas: nuestro{" "}
                <Link href="/selector-de-malabares/" className="font-bold text-[#c8101a] underline">
                  Selector Interactivo de Materiales
                </Link>{" "}
                y el{" "}
                <Link href="/progreso-de-practica/" className="font-bold text-[#c8101a] underline">
                  Registro de Progreso y Validador Siteswap
                </Link>
                , pensados para acompañarte desde tus primeras tres capturas hasta patrones
                avanzados.
              </p>
            </section>

            <section className="space-y-4 border-t border-[#100d0c]/10 pt-8">
              <h2 className="ravel-h text-3xl sm:text-4xl">
                Trayectoria y respaldo empresarial.
              </h2>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Mi trayectoria como emprendedor y editor digital se apoya en años desarrollando
                marcas, operaciones de comercio y plataformas de divulgación útil. Como referencia
                profesional, he impulsado y liderado proyectos como <strong>You Minox</strong>,{" "}
                <strong>Venzzio</strong> y <strong>Proflimsa</strong>, aplicando en cada iniciativa
                el mismo compromiso con el rigor técnico, la claridad informativa y el respeto hacia
                el lector.
              </p>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Si quieres conocer más sobre mi trabajo, publicaciones y proyectos principales,
                puedes visitar mi web oficial en{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-black text-[#c8101a] underline decoration-2 underline-offset-4 hover:text-[#100d0c]"
                >
                  charlielingan.com
                </a>
                .
              </p>
            </section>

            <section className="space-y-4 border-t border-[#100d0c]/10 pt-8">
              <h2 className="ravel-h text-3xl sm:text-4xl">
                Contacto directo y atención al lector.
              </h2>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Si tienes dudas sobre qué pelotas, diábolo, clavas o accesorios encajan mejor con tu
                nivel, o si deseas comunicarte directamente conmigo por cualquier consulta editorial
                o legal sobre {SITE_DOMAIN}, puedes escribirme directamente al correo{" "}
                <a
                  href={`mailto:${LEGAL_OWNER.email}`}
                  className="font-black text-[#0a2a9c] underline underline-offset-4 hover:text-[#c8101a]"
                >
                  {LEGAL_OWNER.email}
                </a>
                .
              </p>

              <div className="grid gap-4 pt-2 sm:grid-cols-3">
                <div className="rounded-2xl bg-[#f5ede7] p-4">
                  <p className="font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                    Titular Legal
                  </p>
                  <p className="mt-1 text-sm font-black text-[#100d0c]">{LEGAL_OWNER.name}</p>
                </div>
                <div className="rounded-2xl bg-[#f5ede7] p-4">
                  <p className="font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                    Domicilio
                  </p>
                  <p className="mt-1 text-sm font-black text-[#100d0c]">{LEGAL_OWNER.address}</p>
                </div>
                <div className="rounded-2xl bg-[#f5ede7] p-4">
                  <p className="font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                    Correo Directo
                  </p>
                  <p className="mt-1 text-sm font-black text-[#100d0c]">{LEGAL_OWNER.email}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
