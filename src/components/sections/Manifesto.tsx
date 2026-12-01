"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { manifesto, manifestoBeats } from "@/content";
import { siteConfig } from "@/config/site";

const EASE = [0.16, 1, 0.3, 1] as const;

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {children}
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const words = manifesto.join(" ¶ ").split(" ");
  const total = words.filter((w) => w !== "¶").length;
  let k = 0;

  return (
    <section id="manifesto" aria-label="Manifesto" className="noise relative overflow-hidden bg-[#050608] py-28 md:py-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_100%,rgba(47,107,255,.14),transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-paper/10 to-transparent" />

      <div className="container-x relative">
        <p className="eyebrow flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-paper/20" aria-hidden="true" />
          Manifesto
          <span className="h-px w-10 bg-paper/20" aria-hidden="true" />
        </p>

        {/* Parágrafos com revelação palavra a palavra ligada ao scroll */}
        <div ref={ref} className="mx-auto mt-14 max-w-5xl md:mt-20">
          <p className="sr-only">{manifesto.join(" ")}</p>
          <div aria-hidden="true" className="space-y-8 text-center font-display text-[clamp(1.6rem,4.2vw,3.2rem)] font-medium leading-[1.15] tracking-[-0.03em]">
            {manifesto.map((para, pi) => (
              <p key={pi} className={pi === 0 ? "text-paper" : "text-paper/90"}>
                {para.split(" ").map((w, wi) => {
                  const i = k++;
                  const start = (i / total) * 0.9;
                  return (
                    <Word key={`${pi}-${wi}`} progress={scrollYProgress} range={[start, start + 0.1]}>
                      {w}
                    </Word>
                  );
                })}
              </p>
            ))}
          </div>
        </div>

        {/* Batidas monumentais */}
        <div className="mx-auto mt-28 max-w-6xl md:mt-44">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 1, ease: EASE }}
            className="text-center font-mono text-xs uppercase tracking-[0.26em] text-mist md:text-sm"
          >
            {manifestoBeats[0]}
          </motion.p>
          <ul className="mt-10 space-y-2 text-center md:mt-14">
            {manifestoBeats.slice(1).map((b, i) => (
              <li key={b} className="overflow-hidden">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ duration: 1.2, delay: i * 0.18, ease: EASE }}
                  className={`block font-display text-[clamp(2.6rem,10vw,8.5rem)] font-medium leading-[0.98] tracking-[-0.05em] ${i === 2 ? "text-paper" : "text-paper/30"}`}
                >
                  {b}
                </motion.span>
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.6, delay: 0.3 }}
          className="mt-24 flex flex-col items-center gap-6 md:mt-36"
        >
          <svg viewBox="0 0 32 32" className="h-10 w-10 text-paper" aria-hidden="true">
            <path d="M16 1.5 30.5 16 16 30.5 1.5 16 16 1.5Z" stroke="currentColor" strokeOpacity=".5" fill="none" />
            <path d="M16 7.5 24.5 16 16 24.5 7.5 16 16 7.5Z" stroke="currentColor" strokeOpacity=".8" fill="none" />
            <path d="M16 12.5 19.5 16 16 19.5 12.5 16 16 12.5Z" fill="#4D8DFF" />
          </svg>
          <p className="font-display text-[clamp(1.3rem,3.4vw,2.2rem)] font-medium tracking-[0.3em]">{siteConfig.name}.</p>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-signal-soft md:text-xs">{siteConfig.signature}</p>
        </motion.div>
      </div>
    </section>
  );
}
