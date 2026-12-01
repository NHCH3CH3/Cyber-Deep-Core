"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ecosystemLinks, ecosystemNodes, type EcosystemNodeId } from "@/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

const SIZE = 600;
const C = SIZE / 2;
const R = 228;

export function Ecosystem() {
  const [active, setActive] = useState<EcosystemNodeId>("data");
  const [interacted, setInteracted] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { margin: "-20% 0px -20% 0px" });

  const pos = useMemo(() => {
    const m = {} as Record<EcosystemNodeId, { x: number; y: number; a: number }>;
    ecosystemNodes.forEach((n, i) => {
      const a = (-90 + i * (360 / ecosystemNodes.length)) * (Math.PI / 180);
      m[n.id] = { x: C + Math.cos(a) * R, y: C + Math.sin(a) * R, a };
    });
    return m;
  }, []);

  // Ciclo automático até o usuário interagir
  useEffect(() => {
    if (interacted || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      setActive((cur) => {
        const i = ecosystemNodes.findIndex((n) => n.id === cur);
        return ecosystemNodes[(i + 1) % ecosystemNodes.length].id;
      });
    }, 3200);
    return () => clearInterval(t);
  }, [interacted, inView]);

  const select = (id: EcosystemNodeId) => {
    setInteracted(true);
    setActive(id);
  };

  const connected = new Set<EcosystemNodeId>([active]);
  ecosystemLinks.forEach(([a, b]) => {
    if (a === active) connected.add(b);
    if (b === active) connected.add(a);
  });
  const activeNode = ecosystemNodes.find((n) => n.id === active)!;
  const activeIdx = ecosystemNodes.findIndex((n) => n.id === active);

  return (
    <section id="ecossistemas" aria-labelledby="eco-title" className="relative overflow-hidden border-t border-paper/[.06] bg-graphite/40 py-24 md:py-36">
      <div aria-hidden="true" className="bg-grid-fine pointer-events-none absolute inset-0 [mask-image:radial-gradient(50%_50%_at_35%_55%,black,transparent)]" />
      <div className="container-x relative">
        <SectionHeading
          id="eco-title"
          index="04"
          label="Ecossistemas digitais"
          title={
            <>
              Tudo conectado. <span className="text-mist">Uma visão completa.</span>
            </>
          }
          intro="Não desenvolvemos ferramentas isoladas. Estruturamos ecossistemas onde aplicações, dados, finanças, infraestrutura e automações operam como um único sistema."
        />

        <div ref={wrap} className="mt-14 grid items-center gap-10 md:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Mapa */}
          <div className="relative mx-auto w-full max-w-[640px] lg:col-span-7">
            <div className="relative aspect-square">
              <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
                <defs>
                  <radialGradient id="eco-core">
                    <stop offset="0%" stopColor="#4D8DFF" stopOpacity=".45" />
                    <stop offset="100%" stopColor="#4D8DFF" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx={C} cy={C} r={R} fill="none" stroke="#F5F7FA" strokeOpacity=".07" />
                <circle cx={C} cy={C} r={R * 0.62} fill="none" stroke="#F5F7FA" strokeOpacity=".05" strokeDasharray="2 6" className="animate-spin-slower origin-center" style={{ transformBox: "fill-box" }} />
                <circle cx={C} cy={C} r={150} fill="url(#eco-core)" />

                {/* Ligações entre nós */}
                {ecosystemLinks.map(([a, b]) => {
                  const on = a === active || b === active;
                  const pa = pos[a];
                  const pb = pos[b];
                  const mx = (pa.x + pb.x) / 2;
                  const my = (pa.y + pb.y) / 2;
                  // curva levemente para dentro (em direção ao núcleo)
                  const cx = mx + (C - mx) * 0.35;
                  const cy = my + (C - my) * 0.35;
                  return (
                    <path
                      key={`${a}-${b}`}
                      d={`M${pa.x} ${pa.y} Q${cx} ${cy} ${pb.x} ${pb.y}`}
                      fill="none"
                      stroke={on ? "#4D8DFF" : "#F5F7FA"}
                      strokeOpacity={on ? 0.75 : 0.08}
                      strokeWidth={on ? 1.2 : 1}
                      style={{ transition: "stroke .5s, stroke-opacity .5s" }}
                    />
                  );
                })}

                {/* Raios do núcleo */}
                {ecosystemNodes.map((n) => {
                  const p = pos[n.id];
                  const on = connected.has(n.id);
                  return (
                    <g key={n.id}>
                      <path
                        id={`ray-${n.id}`}
                        d={`M${C} ${C} L${p.x} ${p.y}`}
                        stroke={n.id === active ? "#7FB0FF" : "#F5F7FA"}
                        strokeOpacity={n.id === active ? 0.8 : on ? 0.25 : 0.1}
                        strokeDasharray="2 5"
                        className="animate-dash"
                        style={{ transition: "stroke-opacity .5s" }}
                      />
                      <circle r="2" fill="#7FB0FF" className="motion-reduce:hidden" opacity={on ? 1 : 0.4}>
                        <animateMotion dur={`${2.6 + (n.label.length % 5) * 0.4}s`} repeatCount="indefinite" keyPoints={n.id.length % 2 ? "0;1" : "1;0"} keyTimes="0;1" calcMode="linear">
                          <mpath href={`#ray-${n.id}`} />
                        </animateMotion>
                      </circle>
                    </g>
                  );
                })}

                {/* Núcleo */}
                <g transform={`translate(${C} ${C})`}>
                  <rect x="-34" y="-34" width="68" height="68" transform="rotate(45)" fill="#0B0E13" stroke="#F5F7FA" strokeOpacity=".35" />
                  <rect x="-22" y="-22" width="44" height="44" transform="rotate(45)" fill="none" stroke="#4D8DFF" strokeOpacity=".7" />
                  <rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" fill="#4D8DFF" />
                  <circle r="58" fill="none" stroke="#4D8DFF" strokeOpacity=".25" className="animate-pulse-dot" />
                </g>
              </svg>

              {/* Nós (botões acessíveis sobre o SVG) */}
              {ecosystemNodes.map((n, i) => {
                const p = pos[n.id];
                const isActive = n.id === active;
                const on = connected.has(n.id);
                const right = Math.cos(p.a) > 0.2;
                const left = Math.cos(p.a) < -0.2;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => select(n.id)}
                    onMouseEnter={() => select(n.id)}
                    onFocus={() => select(n.id)}
                    aria-pressed={isActive}
                    aria-label={n.label}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 p-2"
                    style={{ left: `${(p.x / SIZE) * 100}%`, top: `${(p.y / SIZE) * 100}%` }}
                  >
                    <span
                      className={cn(
                        "relative flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[0.6rem] transition-all duration-500 sm:h-11 sm:w-11",
                        isActive
                          ? "scale-110 border-signal bg-signal text-void shadow-[0_0_0_8px_rgba(77,141,255,.12),0_0_40px_rgba(77,141,255,.45)]"
                          : on
                            ? "border-signal/60 bg-void text-signal-soft"
                            : "border-paper/20 bg-void text-mist group-hover:border-paper/50 group-hover:text-paper",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "pointer-events-none absolute hidden whitespace-nowrap font-mono text-[0.66rem] uppercase tracking-[0.16em] transition-colors duration-500 md:block",
                        isActive ? "text-paper" : on ? "text-fog" : "text-mist/70",
                      )}
                      style={
                        right
                          ? { left: "100%", top: "50%", transform: "translateY(-50%)" }
                          : left
                            ? { right: "100%", top: "50%", transform: "translateY(-50%)" }
                            : p.y < C
                              ? { bottom: "100%", left: "50%", transform: "translateX(-50%)" }
                              : { top: "100%", left: "50%", transform: "translateX(-50%)" }
                      }
                    >
                      {n.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Painel de detalhes */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-paper/[.08] bg-void/70 p-6 backdrop-blur md:p-8" aria-live="polite">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Componente</span>
                <span className="font-mono text-xs text-signal">
                  {String(activeIdx + 1).padStart(2, "0")} / {ecosystemNodes.length}
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="mt-6 font-display text-3xl font-medium tracking-[-0.025em]">{activeNode.label}</h3>
                  <p className="mt-3 min-h-[3.25rem] leading-relaxed text-fog">{activeNode.desc}</p>
                  <p className="eyebrow mt-6">Conecta-se a</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {[...connected]
                      .filter((id) => id !== active)
                      .map((id) => (
                        <li key={id} className="rounded-full border border-signal/30 bg-signal/[.06] px-3 py-1 text-xs text-signal-soft">
                          {ecosystemNodes.find((n) => n.id === id)!.label}
                        </li>
                      ))}
                    <li className="rounded-full border border-paper/15 px-3 py-1 text-xs text-fog">Núcleo CDC</li>
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Lista navegável (essencial no mobile) */}
            <ul className="mt-6 grid grid-cols-2 gap-2" aria-label="Componentes do ecossistema">
              {ecosystemNodes.map((n, i) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => select(n.id)}
                    aria-pressed={n.id === active}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-[0.82rem] transition-colors duration-300",
                      n.id === active
                        ? "border-signal/60 bg-signal/[.08] text-paper"
                        : "border-paper/[.07] text-fog hover:border-paper/20 hover:text-paper",
                    )}
                  >
                    <span className="font-mono text-[0.6rem] text-signal/80">{String(i + 1).padStart(2, "0")}</span>
                    <span className="leading-tight">{n.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
