"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { projects, type ProjectMockup } from "@/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { DashboardMockup } from "@/components/visuals/mockups/DashboardMockup";
import { FinanceMockup } from "@/components/visuals/mockups/FinanceMockup";
import { OpsMockup } from "@/components/visuals/mockups/OpsMockup";
import { WebMockup } from "@/components/visuals/mockups/WebMockup";

const mockups: Record<ProjectMockup, () => React.JSX.Element> = {
  bi: DashboardMockup,
  finance: FinanceMockup,
  ops: OpsMockup,
  web: WebMockup,
};

const EASE = [0.16, 1, 0.3, 1] as const;

export function Projects() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = projects[index];
  const Mock = mockups[p.mockup];

  const go = (i: number, focus = false) => {
    const n = (i + projects.length) % projects.length;
    setIndex(n);
    if (focus) tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") (e.preventDefault(), go(index + 1, true));
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") (e.preventDefault(), go(index - 1, true));
    if (e.key === "Home") (e.preventDefault(), go(0, true));
    if (e.key === "End") (e.preventDefault(), go(projects.length - 1, true));
  };

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="relative overflow-hidden border-t border-paper/[.06] py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          id="projetos-title"
          index="05"
          label="Projetos e experiência"
          title={
            <>
              Capacidade em <span className="text-mist">demonstração.</span>
            </>
          }
          intro={
            <>
              Projetos conceituais que demonstram arquiteturas e soluções que a CYBER DEEP CORE é capaz de estruturar.{" "}
              <span className="text-paper">Não representam clientes reais</span> e não exibem resultados de terceiros — dados e
              números são ilustrativos.
            </>
          }
        />

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Projetos conceituais"
          onKeyDown={onKey}
          className="mt-14 -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:mt-20 md:grid md:grid-cols-4 md:overflow-visible md:px-0"
        >
          {projects.map((pr, i) => (
            <button
              key={pr.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${pr.id}`}
              aria-selected={i === index}
              aria-controls={`panel-${pr.id}`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => go(i)}
              className={cn(
                "group relative min-w-[15rem] snap-start overflow-hidden rounded-xl border p-4 text-left transition-colors duration-500 md:min-w-0",
                i === index ? "border-paper/20 bg-graphite" : "border-paper/[.07] hover:border-paper/15",
              )}
            >
              <span className="font-mono text-[0.6rem] text-signal">0{i + 1}</span>
              <span className="mt-2 block font-display text-[0.98rem] leading-tight text-paper">{pr.name.split(" — ")[0]}</span>
              <span className="mt-1 block text-xs text-mist">{pr.name.split(" — ")[1]}</span>
              {i === index && (
                <motion.span layoutId="proj-bar" className="absolute inset-x-0 bottom-0 h-px bg-signal" transition={{ duration: 0.6, ease: EASE }} />
              )}
            </button>
          ))}
        </div>

        {/* Painel */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-paper/[.08] bg-graphite/40">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={p.id}
              role="tabpanel"
              id={`panel-${p.id}`}
              aria-labelledby={`tab-${p.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="grid lg:grid-cols-12"
            >
              <div className="relative order-2 border-t border-paper/[.06] p-6 md:p-10 lg:order-1 lg:col-span-5 lg:border-r lg:border-t-0">
                <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: EASE }}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-signal/40 bg-signal/[.08] px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-signal-soft">
                    <span className="h-1 w-1 rounded-full bg-signal" />
                    {p.label}
                  </span>
                  <h3 className="mt-6 font-display text-[1.7rem] font-medium leading-tight tracking-[-0.025em] md:text-3xl">{p.name}</h3>
                  <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-mist">{p.segment}</p>

                  <dl className="mt-8 space-y-6 text-[0.95rem] leading-relaxed">
                    <div>
                      <dt className="eyebrow">Desafio</dt>
                      <dd className="mt-2 text-fog">{p.challenge}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow">Solução desenvolvida</dt>
                      <dd className="mt-2 text-paper/90">{p.solution}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow">Arquitetura envolvida</dt>
                      <dd className="mt-3">
                        <ul className="flex flex-wrap gap-2">
                          {p.architecture.map((a) => (
                            <li key={a} className="rounded-md border border-paper/10 bg-void/50 px-2.5 py-1 font-mono text-[0.65rem] text-fog">
                              {a}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div>
                      <dt className="eyebrow">Resultados</dt>
                      <dd className="mt-2 text-sm text-mist">{p.results}</dd>
                    </div>
                  </dl>
                </motion.div>
              </div>

              <div className="relative order-1 overflow-hidden p-5 pb-10 md:p-10 lg:order-2 lg:col-span-7 lg:flex lg:items-center">
                <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent)]" />
                <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/10 blur-[90px]" />
                <motion.div
                  className="relative w-full"
                  initial={{ y: 30, opacity: 0, rotateX: 8, scale: 0.97 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0, scale: 1 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
                  style={{ transformPerspective: 1200 }}
                  role="img"
                  aria-label={`Mockup conceitual: ${p.name}. Dados ilustrativos.`}
                >
                  <Mock />
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-mist">
            <span className="text-paper">0{index + 1}</span> / 0{projects.length}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(index - 1)} aria-label="Projeto anterior" className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/15 transition-colors hover:border-signal/70 hover:bg-signal/10">
              <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true"><path d="M11 6H1m4-4L1 6l4 4" stroke="currentColor" strokeWidth="1.2" fill="none" /></svg>
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label="Próximo projeto" className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/15 transition-colors hover:border-signal/70 hover:bg-signal/10">
              <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true"><path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" fill="none" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
