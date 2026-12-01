"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { HeroCanvas } from "@/components/visuals/HeroCanvas";
import { ButtonAnchor } from "@/components/ui/Button";

const EASE = [0.16, 1, 0.3, 1] as const;
const lines = [["THE", "DIGITAL"], ["INFRASTRUCTURE"], ["OF", "WHAT'S", "NEXT."]];
const pillars = ["Architecture", "Software", "Data", "Infrastructure", "Intelligence"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const canvasY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const canvasOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  let wordIndex = 0;

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      className="noise relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-void"
    >
      {/* Fundo: arquitetura digital 3D */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y: canvasY, opacity: canvasOpacity }}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.2, ease: EASE }}
      >
        <HeroCanvas className="h-full w-full" />
      </motion.div>
      {/* Vinhetas para legibilidade */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_70%_40%,transparent_30%,#08090c_85%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-void via-void/80 to-transparent md:h-1/2" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-1/2 bg-gradient-to-r from-void/90 to-transparent md:block" />

      {/* Marcas de enquadramento (HUD) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-20 bottom-6 hidden md:block">
        <div className="container-x relative h-full">
          {["left-10 top-6 border-l border-t", "right-10 top-6 border-r border-t", "left-10 bottom-0 border-b border-l", "right-10 bottom-0 border-b border-r"].map((c) => (
            <span key={c} className={`absolute h-4 w-4 border-paper/25 ${c}`} />
          ))}
        </div>
      </div>

      <motion.div style={{ y: textY }} className="container-x relative flex flex-1 flex-col justify-end pt-28 pb-10 md:justify-center md:pb-10 md:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
          className="eyebrow flex items-center gap-3"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse-dot" aria-hidden="true" />
          Cyber Deep Core — Digital Engineering
        </motion.p>

        <h1
          id="hero-title"
          className="mt-6 max-w-[15ch] font-display text-[clamp(2.6rem,8.6vw,6.75rem)] font-medium leading-[0.92] tracking-[-0.045em] md:mt-8"
        >
          <span className="sr-only">The digital infrastructure of what&apos;s next.</span>
          <span aria-hidden="true">
            {lines.map((line, li) => (
              <span key={li} className="block overflow-hidden pb-[0.06em]">
                {line.map((w) => {
                  const i = wordIndex++;
                  const isAccent = w === "NEXT.";
                  return (
                    <motion.span
                      key={w}
                      className={`mr-[0.22em] inline-block ${isAccent ? "text-signal-soft" : "text-gradient"}`}
                      initial={{ y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{ duration: 1.1, delay: 0.35 + i * 0.08, ease: EASE }}
                    >
                      {w}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.1, ease: EASE }}
          className="mt-5 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-mist md:text-xs"
          lang="pt-BR"
        >
          A infraestrutura digital do que vem a seguir.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.2, ease: EASE }}
          className="mt-7 max-w-[34rem] text-[1.02rem] leading-relaxed text-fog md:text-lg"
        >
          Projetamos, desenvolvemos e conectamos soluções tecnológicas que transformam operações empresariais em
          estruturas digitais inteligentes, eficientes e escaláveis.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.35, ease: EASE }}
          className="mt-9 flex flex-col gap-3 xs:flex-row sm:items-center"
        >
          <ButtonAnchor href="#solucoes">Explorar soluções</ButtonAnchor>
          <ButtonAnchor href="#contato" variant="outline">
            Falar com um especialista
          </ButtonAnchor>
        </motion.div>
      </motion.div>

      {/* Barra inferior */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.7 }}
        className="container-x relative hidden items-end justify-between pb-8 md:flex"
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Pilares">
          {pillars.map((p, i) => (
            <li key={p} className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-mist">
              <span className="mr-2 text-signal/80">0{i + 1}</span>
              {p}
            </li>
          ))}
        </ul>
        <a href="#sobre" className="group flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-mist hover:text-paper">
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-paper/15" aria-hidden="true">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-signal [animation:scan_2.2s_cubic-bezier(.16,1,.3,1)_infinite]" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
