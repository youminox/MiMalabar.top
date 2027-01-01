"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  DISCIPLINE_OPTIONS,
  SELECTOR_GEAR_CATALOG,
  type BudgetTier,
  type DisciplineId,
  type EnvironmentPref,
  type ExperienceLevel,
} from "@/lib/juggling-selector-data";
import { SELECTOR_PRESET_EVENT } from "@/lib/chat-constants";
import AmazonButton from "@/components/AmazonButton";

interface JugglingMaterialSelectorProps {
  publishedSlugs?: string[];
}

export default function JugglingMaterialSelector({
  publishedSlugs = [],
}: JugglingMaterialSelectorProps) {
  const [discipline, setDiscipline] = useState<DisciplineId>("pelotas");
  const [level, setLevel] = useState<ExperienceLevel>("principiante");
  const [environment, setEnvironment] = useState<EnvironmentPref>("interior");
  const [budget, setBudget] = useState<BudgetTier | "todos">("todos");
  const [heightCm, setHeightCm] = useState<number>(172);
  const [handSize, setHandSize] = useState<"pequena" | "media" | "grande">("media");

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    const onPreset = (e: Event) => {
      const detail = (e as CustomEvent<{ discipline?: DisciplineId; level?: ExperienceLevel }>)
        .detail;
      if (detail?.discipline) setDiscipline(detail.discipline);
      if (detail?.level) setLevel(detail.level);
    };
    window.addEventListener(SELECTOR_PRESET_EVENT, onPreset);
    return () => window.removeEventListener(SELECTOR_PRESET_EVENT, onPreset);
  }, []);

  const ergonomicAdvice = useMemo(() => {
    const diaboloStringCm = Math.round(heightCm * 0.85);
    const inseamEst = Math.round(heightCm * 0.45);
    const unicycleWheel = inseamEst < 68 ? "16 pulgadas" : inseamEst < 80 ? "20 pulgadas" : "24 pulgadas";

    if (discipline === "pelotas") {
      if (handSize === "pequena") {
        return {
          title: "Medida ergonómica recomendada: 60–62 mm · 105–115 g",
          detail:
            "Con mano pequeña o si buscas progresar a 4–5 pelotas, prioriza diámetros de 62 mm (tipo Zeekio Taylor Tries o Play MMX 62 mm) para sujetar 2–3 pelotas con comodidad.",
        };
      }
      if (handSize === "grande") {
        return {
          title: "Medida ergonómica recomendada: 67–75 mm · 125–135 g",
          detail:
            "Tu palma aprovecha mejor diámetros de 67–75 mm (Higgins Brothers Pro 130 g, Play MMX 67 mm o Sil-X 75 mm), ofreciendo visibilidad escénica y agarre firme.",
        };
      }
      return {
        title: "Medida ergonómica recomendada: 63–67 mm · 115–130 g",
        detail:
          "El estándar más polivalente para 3 pelotas y trucos técnicos (Mills Mess, Box, Ducha). Elige relleno de mijo sin rebote para interior o silicona líquida para exterior.",
      };
    }
    if (discipline === "diabolo") {
      return {
        title: `Longitud ideal de cuerda para ${heightCm} cm: ~${diaboloStringCm} cm`,
        detail:
          "Mide la cuerda desde el suelo hasta tu axila/hombro (aprox. 85% de tu estatura). Para aprender trucos largos rápido, elige triple rodamiento; para técnica pura de escuela, eje fijo.",
      };
    }
    if (discipline === "equilibrio") {
      return {
        title: `Rueda estimada de monociclo: ${unicycleWheel} (entrepierna ~${inseamEst} cm)`,
        detail:
          "Para aprender y hacer trucos circenses o freestyle, la rueda de 20\" es el estándar universal en adultos; reserva 16\" para niños y 24\" para desplazamientos.",
      };
    }
    if (discipline === "clavas") {
      return {
        title:
          level === "principiante"
            ? "Clava recomendada: 50–52 cm · 210–215 g (una pieza o mango blando)"
            : "Clava recomendada: 52 cm · 218–225 g (alma fresno o PX3)",
        detail:
          "Empieza con mango tubular o una pieza para no lastimar los dedos. Al pasar a passing en pareja, prioriza cuerpos largos de giro estable como Play PX3 Sirius o Henrys Pirouette.",
      };
    }
    return {
      title: `Configuración sugerida (${level}) · ${heightCm} cm`,
      detail:
        "Hemos cruzado tu disciplina, nivel y entorno de práctica con especificaciones reales (peso, agarre y resistencia a caídas) para mostrarte los 3 mejores modelos en Amazon.",
    };
  }, [discipline, level, heightCm, handSize]);

  const rankedMatches = useMemo(() => {
    const scored = SELECTOR_GEAR_CATALOG.map((item) => {
      let score = 0;
      if (item.discipline === discipline) score += 60;
      if (item.levels.includes(level)) score += 20;
      if (item.environments.includes(environment)) score += 12;
      if (budget === "todos" || item.budget === budget) score += 8;
      return { item, score };
    })
      .filter((x) => x.item.discipline === discipline)
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, 3);
  }, [discipline, level, environment, budget]);

  return (
    <div className="rounded-[2rem] border border-[#100d0c]/15 bg-white p-6 shadow-xl sm:p-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#100d0c]/12 pb-6">
        <div>
          <span className="inline-flex rounded-full bg-[#c8101a]/12 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
            Herramienta Interactiva · 28 Modelos Reales Amazon
          </span>
          <h2 className="ravel-h mt-3 text-3xl sm:text-5xl">
            Selector de material de malabares.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#100d0c]/75 sm:text-base">
            Ajusta tu disciplina, experiencia, entorno y medidas para calcular tu talla ergonómica y
            descubrir el Top 3 de productos verificados en Amazon España y USA/Latam.
          </p>
        </div>
      </div>

      {/* Discipline Pills */}
      <div className="mt-6">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/70">
          1. ¿Qué disciplina quieres practicar?
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {DISCIPLINE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDiscipline(opt.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-black transition-all sm:text-sm ${
                discipline === opt.id
                  ? "bg-[#100d0c] text-[#ece0d8] shadow-md"
                  : "border border-[#100d0c]/15 bg-[#f7efe9] text-[#100d0c] hover:border-[#c8101a]"
              }`}
            >
              <span>{opt.icon}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Filters Grid */}
      <div className="mt-6 grid gap-5 rounded-3xl bg-[#f7efe9] p-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
            2. Nivel actual
          </label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as ExperienceLevel)}
            className="mt-2 w-full rounded-2xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
          >
            <option value="principiante">Principiante / Desde cero</option>
            <option value="intermedio">Intermedio (trucos y 4+ objetos)</option>
            <option value="profesional">Profesional / Escenario y Passing</option>
          </select>
        </div>

        <div>
          <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
            3. Entorno habitual
          </label>
          <select
            value={environment}
            onChange={(e) => setEnvironment(e.target.value as EnvironmentPref)}
            className="mt-2 w-full rounded-2xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
          >
            <option value="interior">Interior silencioso (sin rebote)</option>
            <option value="exterior">Parque / Aire libre y viento</option>
            <option value="noche-led">Espectáculo nocturno / LED</option>
            <option value="infantil-escolar">Niños / Educación Física</option>
          </select>
        </div>

        <div>
          <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
            4. Presupuesto
          </label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value as BudgetTier | "todos")}
            className="mt-2 w-full rounded-2xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
          >
            <option value="todos">Cualquier gama</option>
            <option value="economico">Gama Iniciación / Accesible</option>
            <option value="medio">Gama Intermedia / Calidad-Precio</option>
            <option value="pro">Gama Profesional / Competición</option>
          </select>
        </div>

        <div>
          {discipline === "pelotas" ? (
            <>
              <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                5. Tamaño de tu mano
              </label>
              <select
                value={handSize}
                onChange={(e) => setHandSize(e.target.value as "pequena" | "media" | "grande")}
                className="mt-2 w-full rounded-2xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
              >
                <option value="pequena">Pequeña / Juvenil (&lt; 17 cm)</option>
                <option value="media">Media estándar (17–19,5 cm)</option>
                <option value="grande">Grande (&gt; 19,5 cm)</option>
              </select>
            </>
          ) : (
            <>
              <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                5. Tu estatura: {heightCm} cm
              </label>
              <input
                type="range"
                min={120}
                max={205}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="mt-3.5 w-full accent-[#c8101a]"
              />
            </>
          )}
        </div>
      </div>

      {/* Ergonomic Sizing Callout */}
      <div className="mt-6 rounded-3xl border border-[#0a2a9c]/25 bg-[#0a2a9c]/[0.06] p-5">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
          Diagnóstico Ergonómico Automático
        </p>
        <p className="mt-1 text-lg font-black text-[#100d0c]">{ergonomicAdvice.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-[#100d0c]/85">{ergonomicAdvice.detail}</p>
      </div>

      {/* Top 3 Recommendations */}
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {rankedMatches.map(({ item }, idx) => (
          <div
            key={item.id}
            className={`flex flex-col justify-between rounded-3xl border p-5 transition-all ${
              idx === 0
                ? "border-[#c8101a] bg-[#fff8f6] shadow-md"
                : "border-[#100d0c]/15 bg-[#faf6f3]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#ece0d8]">
                  {idx === 0 ? "★ Mejor encaje" : `Opción #${idx + 1}`}
                </span>
                <span className="font-mono text-xs font-bold text-[#c8101a]">
                  {item.budget === "economico"
                    ? "Gama Accesible"
                    : item.budget === "medio"
                      ? "Calidad-Precio"
                      : "Gama Pro"}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-black leading-snug tracking-[-0.03em] text-[#100d0c]">
                {item.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#100d0c]/80">{item.highlight}</p>

              <ul className="mt-4 space-y-1.5 border-t border-[#100d0c]/10 pt-3 font-mono text-xs text-[#100d0c]/80">
                <li>
                  <strong>Peso:</strong> {item.weightGrams}
                </li>
                <li>
                  <strong>Medida:</strong> {item.dimensions}
                </li>
                <li>
                  <strong>Material:</strong> {item.material}
                </li>
              </ul>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <AmazonButton
                queryES={item.queryES}
                queryUS={item.queryUS}
                label="Ver en Amazon"
              />
              {publishedSet.has(item.reviewSlug) && (
                <Link
                  href={`/${item.reviewSlug}/`}
                  className="text-center text-xs font-black text-[#0a2a9c] underline underline-offset-4 hover:text-[#c8101a]"
                >
                  Leer análisis técnico completo →
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
