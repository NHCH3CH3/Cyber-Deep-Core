"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { approach } from "@/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

export function Approach() {
  const track = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const [reached, setReached] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setReached(Math.min(approach.length, Math.floor(v * approach.length + 0.35)));
  });

  return (
    <section id="abordagem" aria-labelledby="abordagem-title" className="relative overflow-hidden border-t border-paper/[.06] py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[36rem] w-[36rem] rounded-full bg-signal/[.06] blur-[120px]" />
      <div className="container-x relative">
        <SectionHeading
          id="abordagem-title"
          index="03"
          label="Nossa abordagem"
          title={
            <>
              Complexidade exige <span className="text-signal-soft">inteligência.</span>
            </>
          }
          intro="Um método em quatro etapas que reduz incerteza, organiza decisões e transforma requisitos em estrutura funcionando — e evoluindo."
        />

        <ol ref={track} className="relative mt-16 grid gap-0 md:mt-24 lg:grid-cols-4 lg:gap-6">
          {/* Trilha — vertical (mobile) */}
          <div aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-paper/10 lg:hidden">
            <motion.div style={{ scaleY: progress }} className="h-full w-full origin-top bg-gradient-to-b from-signal to-signal-soft" />
          </div>
          {/* Trilha — horizontal (desktop) */}
          <div aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden h-px bg-paper/10 lg:block">
            <motion.div style={{ scaleX: progress }} className="h-full w-full origin-left bg-gradient-to-r from-signal to-signal-soft" />
          </div>

          {approach.map((step, i) => {
            const on = reached > i;
            return (
              <li key={step.code} className="relative pb-14 pl-10 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-14">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-0 flex h-[15px] w-[15px] items-center justify-center rounded-full border transition-all duration-700",
                    on ? "border-signal bg-void shadow-[0_0_0_6px_rgba(77,141,255,.12)]" : "border-paper/25 bg-void",
                  )}
                >
                  <span className={cn("h-[5px] w-[5px] rounded-full transition-colors duration-700", on ? "bg-signal" : "bg-paper/25")} />
                </span>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ duration: 0.9, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    "rounded-2xl border p-6 transition-colors duration-700 md:p-7",
                    on ? "border-paper/[.12] bg-graphite/70" : "border-paper/[.06] bg-graphite/25",
                  )}
                >
                  <div className="flex items-baseline justify-between">
                    <span className={cn("font-mono text-xs tracking-[0.2em] transition-colors duration-700", on ? "text-signal" : "text-mist")}>
                      {step.code}
                    </span>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-mist">
                      Fase {i + 1}/{approach.length}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-[1.75rem] font-medium tracking-[-0.025em] lg:mt-10">{step.title}</h3>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-fog">{step.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Elementos da etapa">
                    {step.tags.map((t) => (
                      <li key={t} className="rounded-full border border-paper/10 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-mist">
                        {t}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
