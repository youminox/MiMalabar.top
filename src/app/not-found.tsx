import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-[#ece0d8] pb-24 pt-36">
      <div className="wrap max-w-3xl text-center">
        <span className="inline-flex rounded-full bg-[#c8101a]/12 px-4 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Error 404 · MiMalabar.top
        </span>
        <h1
          className="ravel-h mt-5"
          style={{ fontSize: "clamp(42px, 7vw, 88px)" }}
        >
          Se nos cayó esa pelota.
        </h1>
        <p className="mt-5 text-lg text-[#100d0c]/80">
          La página que buscas no existe o fue movida. Puedes volver al inicio, explorar nuestras 8
          disciplinas de malabares o elegir tu equipo ideal en el selector interactivo.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn">
            Volver al inicio
          </Link>
          <Link
            href="/selector-de-malabares/"
            className="inline-flex min-h-[56px] items-center justify-center rounded-full border-2 border-[#100d0c] px-8 text-base font-black text-[#100d0c] transition-colors hover:bg-[#100d0c] hover:text-[#ece0d8]"
          >
            Abrir Selector de Material
          </Link>
        </div>
      </div>
    </section>
  );
}
