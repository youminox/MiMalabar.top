"use client";

import { useEffect, useRef } from "react";
import { scrollToSelector } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelMalabarShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(
          1
        )}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    document.fonts?.ready.then(buildThread).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="disciplinas" ref={sectionRef}>
      {/* Self-drawing Continuous Crimson Parabolic Thread */}
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="showcase-inner">
        <h2 className="ravel-h" style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}>
          Dos mundos.
          <br />
          Una misma gravedad.
        </h2>

        {/* Row 1: Pelotas & Contacto */}
        <article id="cascada" className="row">
          <div ref={visual1Ref} className="row-visual">
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de cascada de tres pelotas beanbag calibradas con arco parabólico Siteswap"
            >
              <rect
                x="44"
                y="84"
                width="512"
                height="432"
                rx="34"
                fill="#f7efe8"
                stroke="#100d0c"
                strokeWidth="5"
              />
              {/* Siteswap figure-8 dotted arc */}
              <path
                d="M150 380 C180 150, 420 150, 450 380 C420 430, 340 310, 300 250 C260 310, 180 430, 150 380"
                fill="none"
                stroke="#c8101a"
                strokeWidth="4"
                strokeDasharray="10 10"
              />
              {/* 3 Stitched Juggling Balls */}
              <g transform="translate(185, 355)">
                <circle r="54" fill="#c8101a" />
                <path d="M-46 -12 C-15 6, 15 6, 46 -12" stroke="#7d070d" strokeWidth="4" fill="none" />
                <path d="M-48 16 C-15 32, 15 32, 48 16" stroke="#7d070d" strokeWidth="4" fill="none" />
              </g>
              <g transform="translate(300, 195)">
                <circle r="58" fill="#0a2a9c" />
                <path d="M-48 -14 C-15 6, 15 6, 48 -14" stroke="#051657" strokeWidth="4" fill="none" />
                <path d="M-50 16 C-15 34, 15 34, 50 16" stroke="#051657" strokeWidth="4" fill="none" />
              </g>
              <g transform="translate(415, 355)">
                <circle r="54" fill="#7a4a00" />
                <path d="M-46 -12 C-15 6, 15 6, 46 -12" stroke="#472a00" strokeWidth="4" fill="none" />
                <path d="M-48 16 C-15 32, 15 32, 48 16" stroke="#472a00" strokeWidth="4" fill="none" />
              </g>
              <rect x="190" y="454" width="220" height="36" rx="18" fill="#100d0c" />
              <text
                x="300"
                y="477"
                textAnchor="middle"
                fill="#ece0d8"
                fontSize="14"
                fontWeight="900"
                fontFamily="monospace"
              >
                62–75 MM · 110–135 G
              </text>
            </svg>
          </div>

          <div className="row-copy">
            <h3>La Cascada.</h3>
            <p>
              Pelotas rellenas de mijo sin rebote, híbridas de silicona líquida y esferas acrílicas
              de contacto. Peso calibrado al gramo para encadenar desde tus primeras 3 capturas
              hasta 5 pelotas en aire.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => scrollToSelector({ discipline: "pelotas" })}
                className="btn"
              >
                Elegir mis pelotas
              </button>
              <a href="/categoria/pelotas-de-malabares/" className="more">
                Ver guías de pelotas
              </a>
            </div>
          </div>
        </article>

        {/* Row 2: Diábolos, Clavas y Flow Arts */}
        <article id="giro-libre" className="row">
          <div
            className="row-copy row-second-copy"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
          >
            <h3>El Giro Libre.</h3>
            <p>
              Diábolos de triple rodamiento que mantienen la inercia en trucos largos, clavas de
              fresno o núcleo flexible PX3 para passing en pareja y accesorios LED recargables para
              escenario nocturno.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => scrollToSelector({ discipline: "diabolo" })}
                className="btn"
              >
                Configurar diábolo o clavas
              </button>
              <a href="/categoria/diabolos/" className="more">
                Explorar diábolos
              </a>
            </div>
          </div>

          <div ref={visual2Ref} className="row-visual row-second-visual" style={{ order: 2 }}>
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de diábolo de triple rodamiento sobre cuerda y clava modular de malabares"
            >
              <rect
                x="44"
                y="84"
                width="512"
                height="432"
                rx="34"
                fill="#100d0c"
                stroke="#100d0c"
                strokeWidth="5"
              />
              {/* Taut diabolo string */}
              <path
                d="M110 210 Q300 410 490 210"
                fill="none"
                stroke="#ece0d8"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Diabolo cups */}
              <path
                d="M276 286 L186 226 A22 72 0 0 0 186 374 L276 314 Z"
                fill="#0a2a9c"
                stroke="#ece0d8"
                strokeWidth="4"
              />
              <path
                d="M324 286 L414 226 A22 72 0 0 1 414 374 L324 314 Z"
                fill="#c8101a"
                stroke="#ece0d8"
                strokeWidth="4"
              />
              {/* Triple bearing center axle */}
              <rect x="276" y="282" width="48" height="36" rx="8" fill="#ece0d8" />
              <circle cx="300" cy="300" r="10" fill="#c8101a" />
              <rect x="175" y="454" width="250" height="36" rx="18" fill="#c8101a" />
              <text
                x="300"
                y="477"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="14"
                fontWeight="900"
                fontFamily="monospace"
              >
                TRIPLE BEARING · 52 CM PX3
              </text>
            </svg>
          </div>
        </article>
      </div>
    </section>
  );
}
