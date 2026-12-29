"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import AmazonButton from "@/components/AmazonButton";

interface TrickProgress {
  id: string;
  name: string;
  discipline: string;
  unit: "capturas" | "segundos" | "metros";
  targetQualify: number;
  bestPR: number;
  flashes: number;
  qualifies: number;
  sessions: number;
  lastPracticed: string | null;
}

const STORAGE_KEY = "mimalabar_practice_log_v1";

const DEFAULT_TRICKS: TrickProgress[] = [
  { id: "cascada-3", name: "Cascada 3 pelotas (Siteswap 3)", discipline: "Pelotas", unit: "capturas", targetQualify: 6, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "ducha-3", name: "La Ducha / Shower (51)", discipline: "Pelotas", unit: "capturas", targetQualify: 12, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "mills-mess", name: "Mills Mess (3 pelotas)", discipline: "Pelotas", unit: "capturas", targetQualify: 12, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "columnas-3", name: "Columnas / Columns (4,4)(4,0)", discipline: "Pelotas", unit: "capturas", targetQualify: 12, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "fuente-4", name: "Fuente 4 pelotas (Siteswap 4)", discipline: "Pelotas", unit: "capturas", targetQualify: 8, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "cascada-5", name: "Cascada 5 pelotas (Siteswap 5)", discipline: "Pelotas", unit: "capturas", targetQualify: 10, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "diabolo-ascensor", name: "Diábolo: Ascensor + Trapecio", discipline: "Diábolo", unit: "capturas", targetQualify: 5, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "diabolo-genocide", name: "Diábolo: Genocide / Suicidio", discipline: "Diábolo", unit: "capturas", targetQualify: 3, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "clavas-3", name: "Cascada 3 clavas (1 giro limpio)", discipline: "Clavas", unit: "capturas", targetQualify: 6, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "passing-6", name: "Passing 6 clavas (4-count)", discipline: "Clavas", unit: "capturas", targetQualify: 12, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "aros-3", name: "Cascada 3 aros (plano limpio)", discipline: "Aros y Platos", unit: "capturas", targetQualify: 12, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "plato-chino", name: "Plato chino girando en varilla", discipline: "Aros y Platos", unit: "segundos", targetQualify: 30, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "poi-3beat", name: "Poi / Cariocas: 3-Beat Weave", discipline: "Poi y Flow", unit: "segundos", targetQualify: 30, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "flower-tictac", name: "Flower Stick: Tic-Tac continuo", discipline: "Flower Stick", unit: "capturas", targetQualify: 20, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "kendama-spike", name: "Kendama: Big Cup → Spike / Lighthouse", discipline: "Kendama", unit: "capturas", targetQualify: 5, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "monociclo-dist", name: "Monociclo sin apoyo (distancia)", discipline: "Equilibrio", unit: "metros", targetQualify: 25, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
  { id: "rola-bola", name: "Rola Bola: equilibrio + 3 pelotas", discipline: "Equilibrio", unit: "segundos", targetQualify: 30, bestPR: 0, flashes: 0, qualifies: 0, sessions: 0, lastPracticed: null },
];

function validateSiteswap(raw: string): {
  valid: boolean;
  objects: number | null;
  message: string;
  throws: number[];
} {
  const clean = raw.trim().toLowerCase().replace(/\s+/g, "");
  if (!clean) {
    return {
      valid: false,
      objects: null,
      message: "Introduce una secuencia numérica como 3, 441, 531, 423 o 5551.",
      throws: [],
    };
  }
  if (!/^[0-9a-f]+$/.test(clean)) {
    return {
      valid: false,
      objects: null,
      message: "Usa solo dígitos 0–9 (o a–f para alturas 10–15 en Siteswap asíncrono).",
      throws: [],
    };
  }
  const throws = clean.split("").map((ch) => parseInt(ch, 16));
  const len = throws.length;
  const sum = throws.reduce((a, b) => a + b, 0);
  if (sum % len !== 0) {
    return {
      valid: false,
      objects: null,
      message: `No es válido: la suma (${sum}) dividida por la longitud (${len}) da ${(sum / len).toFixed(2)}, y el promedio debe ser un número entero de objetos.`,
      throws,
    };
  }

  const landings = new Set<number>();
  for (let i = 0; i < len; i++) {
    const land = (i + throws[i]) % len;
    if (landings.has(land)) {
      return {
        valid: false,
        objects: sum / len,
        message: `Colisión detectada: dos lanzamientos aterrizan en el mismo tiempo de caída (pulso ${land + 1}). No es un Siteswap asíncrono limpio.`,
        throws,
      };
    }
    landings.add(land);
  }

  const objects = sum / len;
  const maxThrow = Math.max(...throws);
  const rhythm =
    len === 1
      ? objects % 2 === 1
        ? "Cascada base simétrica"
        : "Fuente simétrica (cada mano en su lado)"
      : `Ciclo asíncrono de periodo ${len} (altura máxima ${maxThrow})`;

  return {
    valid: true,
    objects,
    message: `Siteswap VÁLIDO para ${objects} ${objects === 1 ? "objeto" : "objetos"} · ${rhythm}.`,
    throws,
  };
}

export default function PracticeProgressTracker() {
  const [tricks, setTricks] = useState<TrickProgress[]>(DEFAULT_TRICKS);
  const [selectedId, setSelectedId] = useState<string>("cascada-3");
  const [attemptVal, setAttemptVal] = useState<string>("12");
  const [customName, setCustomName] = useState<string>("");
  const [totalMinutes, setTotalMinutes] = useState<number>(0);

  // Timer & BPM metronome
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [bpm, setBpm] = useState(145);
  const [beatFlash, setBeatFlash] = useState(false);

  // Siteswap validator
  const [siteswapInput, setSiteswapInput] = useState("441");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.tricks) && parsed.tricks.length > 0) setTricks(parsed.tricks);
        if (typeof parsed.totalMinutes === "number") setTotalMinutes(parsed.totalMinutes);
      }
    } catch {
      // ignore
    }
  }, []);

  const persist = (nextTricks: TrickProgress[], nextMin: number) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ tricks: nextTricks, totalMinutes: nextMin })
      );
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!running) return;
    timerRef.current = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running]);

  useEffect(() => {
    if (!running) return;
    const ms = Math.max(200, Math.round(60000 / bpm));
    const id = setInterval(() => setBeatFlash((v) => !v), ms);
    return () => clearInterval(id);
  }, [running, bpm]);

  const selectedTrick = useMemo(
    () => tricks.find((t) => t.id === selectedId) || tricks[0],
    [tricks, selectedId]
  );

  const siteswapResult = useMemo(() => validateSiteswap(siteswapInput), [siteswapInput]);

  const totalQualifiedTricks = useMemo(
    () => tricks.filter((t) => t.bestPR >= t.targetQualify).length,
    [tricks]
  );

  const handleLogAttempt = () => {
    const val = Math.max(0, Number(attemptVal) || 0);
    if (val <= 0) return;
    const today = new Date().toISOString().slice(0, 10);
    const addMin = seconds >= 60 ? Math.round(seconds / 60) : 1;
    const nextMin = totalMinutes + addMin;

    const next = tricks.map((t) => {
      if (t.id !== selectedTrick.id) return t;
      const isFlash = val >= Math.ceil(t.targetQualify / 2);
      const isQualify = val >= t.targetQualify;
      return {
        ...t,
        bestPR: Math.max(t.bestPR, val),
        flashes: t.flashes + (isFlash ? 1 : 0),
        qualifies: t.qualifies + (isQualify ? 1 : 0),
        sessions: t.sessions + 1,
        lastPracticed: today,
      };
    });

    setTricks(next);
    setTotalMinutes(nextMin);
    setRunning(false);
    setSeconds(0);
    persist(next, nextMin);
  };

  const handleAddCustomTrick = () => {
    const clean = customName.trim();
    if (!clean) return;
    const id = `custom-${Date.now()}`;
    const next: TrickProgress[] = [
      ...tricks,
      {
        id,
        name: clean,
        discipline: "Personalizado",
        unit: "capturas",
        targetQualify: 10,
        bestPR: 0,
        flashes: 0,
        qualifies: 0,
        sessions: 0,
        lastPracticed: null,
      },
    ];
    setTricks(next);
    setSelectedId(id);
    setCustomName("");
    persist(next, totalMinutes);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify({ tricks, totalMinutes }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mimalabar-progreso.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="space-y-8 rounded-[2rem] border border-[#100d0c]/15 bg-white p-6 shadow-xl sm:p-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#100d0c]/12 pb-6">
        <div>
          <span className="inline-flex rounded-full bg-[#0a2a9c]/12 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0a2a9c]">
            Cuaderno de Entrenamiento + Validador Matemático Siteswap
          </span>
          <h2 className="ravel-h mt-3 text-3xl sm:text-5xl">
            Registra tu progreso de práctica.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#100d0c]/75 sm:text-base">
            Guarda tus récords personales de capturas, Flashes y Qualifies en tu navegador sin
            registro obligatorio, entrena con metrónomo de cadencia y comprueba secuencias Siteswap.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="rounded-2xl bg-[#f7efe9] px-4 py-2.5 text-center">
            <p className="font-mono text-[10px] font-bold uppercase text-[#100d0c]/60">
              Trucos Qualify
            </p>
            <p className="text-xl font-black text-[#c8101a]">
              {totalQualifiedTricks}/{tricks.length}
            </p>
          </div>
          <div className="rounded-2xl bg-[#f7efe9] px-4 py-2.5 text-center">
            <p className="font-mono text-[10px] font-bold uppercase text-[#100d0c]/60">
              Minutos Log
            </p>
            <p className="text-xl font-black text-[#0a2a9c]">{totalMinutes} min</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Active Trick Logger + Timer */}
        <div className="space-y-5 rounded-3xl bg-[#f7efe9] p-6 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                Truco / Disciplina en práctica
              </label>
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-bold text-[#100d0c]"
              >
                {tricks.map((t) => (
                  <option key={t.id} value={t.id}>
                    [{t.discipline}] {t.name} (PR: {t.bestPR})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                Mejor serie lograda ({selectedTrick.unit})
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  type="number"
                  min={1}
                  max={9999}
                  value={attemptVal}
                  onChange={(e) => setAttemptVal(e.target.value)}
                  className="w-full rounded-2xl border border-[#100d0c]/15 bg-white px-3.5 py-2.5 text-sm font-black text-[#100d0c]"
                />
                <button
                  type="button"
                  onClick={handleLogAttempt}
                  className="shrink-0 rounded-2xl bg-[#c8101a] px-5 py-2.5 text-sm font-black text-white transition-colors hover:bg-[#a90c15]"
                >
                  Guardar PR
                </button>
              </div>
            </div>
          </div>

          {/* Selected Trick Stats */}
          <div className="grid grid-cols-3 gap-3 rounded-2xl bg-white p-4 text-center">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase text-[#100d0c]/60">
                Récord (PR)
              </p>
              <p className="text-2xl font-black text-[#100d0c]">
                {selectedTrick.bestPR}{" "}
                <span className="text-xs font-semibold text-[#100d0c]/60">
                  {selectedTrick.unit}
                </span>
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase text-[#100d0c]/60">
                Meta Qualify
              </p>
              <p className="text-2xl font-black text-[#0a2a9c]">{selectedTrick.targetQualify}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase text-[#100d0c]/60">
                Sesiones
              </p>
              <p className="text-2xl font-black text-[#7a4a00]">{selectedTrick.sessions}</p>
            </div>
          </div>

          {/* Session Timer & Cadence Pulse */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#100d0c] p-4 text-[#ece0d8]">
            <div className="flex items-center gap-3">
              <span
                className={`inline-block h-3.5 w-3.5 rounded-full transition-transform duration-75 ${
                  running && beatFlash ? "scale-125 bg-[#c8101a]" : "bg-white/30"
                }`}
              />
              <div>
                <p className="font-mono text-[10px] uppercase text-[#ece0d8]/65">
                  Cronómetro & Cadencia ({bpm} BPM)
                </p>
                <p className="font-mono text-2xl font-black text-white">
                  {mm}:{ss}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="range"
                min={90}
                max={210}
                value={bpm}
                onChange={(e) => setBpm(Number(e.target.value))}
                aria-label="Cadencia BPM"
                className="w-24 accent-[#c8101a]"
              />
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="rounded-full bg-[#c8101a] px-4 py-1.5 text-xs font-black text-white hover:bg-[#a90c15]"
              >
                {running ? "Pausar" : "Iniciar"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSeconds(0);
                }}
                className="rounded-full border border-white/25 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/10"
              >
                Cero
              </button>
            </div>
          </div>

          {/* Add Custom Trick */}
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="Añadir truco propio (ej. Burke's Barrage, Vertax 10s)..."
              className="flex-1 rounded-full border border-[#100d0c]/15 bg-white px-4 py-2 text-xs font-bold text-[#100d0c]"
            />
            <button
              type="button"
              onClick={handleAddCustomTrick}
              className="rounded-full bg-[#100d0c] px-4 py-2 text-xs font-black text-[#ece0d8] hover:bg-[#c8101a]"
            >
              + Añadir truco
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-xs font-black text-[#100d0c] hover:border-[#c8101a]"
            >
              Exportar JSON
            </button>
          </div>
        </div>

        {/* Right: Siteswap Mathematical Validator */}
        <div className="flex flex-col justify-between space-y-5 rounded-3xl border border-[#100d0c]/15 bg-[#faf6f3] p-6 lg:col-span-5">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
              Validador Matemático Siteswap
            </p>
            <h3 className="mt-2 text-2xl font-black tracking-[-0.03em] text-[#100d0c]">
              Comprueba si un patrón es jugable.
            </h3>
            <p className="mt-1.5 text-sm text-[#100d0c]/75">
              Aplica la regla del promedio entero y detecta colisiones de caída al instante.
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {["3", "441", "531", "423", "5551", "97531", "432"].map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setSiteswapInput(ex)}
                  className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
                    siteswapInput === ex
                      ? "bg-[#100d0c] text-white"
                      : "border border-[#100d0c]/15 bg-white text-[#100d0c]"
                  }`}
                >
                  {ex}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={siteswapInput}
              onChange={(e) => setSiteswapInput(e.target.value)}
              maxLength={12}
              placeholder="Ej: 441 o 531"
              className="mt-3 w-full rounded-2xl border border-[#100d0c]/20 bg-white px-4 py-3 font-mono text-xl font-black tracking-widest text-[#100d0c]"
            />

            <div
              className={`mt-4 rounded-2xl border p-4 text-sm font-semibold ${
                siteswapResult.valid
                  ? "border-[#0a2a9c]/30 bg-[#0a2a9c]/[0.07] text-[#0a2a9c]"
                  : "border-[#c8101a]/30 bg-[#c8101a]/[0.07] text-[#c8101a]"
              }`}
            >
              {siteswapResult.message}
            </div>
          </div>

          <div className="rounded-2xl border border-[#100d0c]/12 bg-white p-4">
            <p className="text-xs font-bold text-[#100d0c]/75">
              ¿Preparando tu salto a 4–5 pelotas o clavas de precisión?
            </p>
            <div className="mt-3">
              <AmazonButton
                queryES="Zeekio Taylor Tries pelotas malabares"
                queryUS="Zeekio Taylor Tries juggling balls"
                label="Ver pelotas calibradas en Amazon"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
