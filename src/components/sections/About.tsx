import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { CoreDiagram } from "@/components/visuals/CoreDiagram";

const facets = [
  { k: "Software", v: "Desenvolvimento" },
  { k: "Architecture", v: "Arquitetura digital" },
  { k: "Infrastructure", v: "Infraestrutura" },
  { k: "Intelligence", v: "Inteligência aplicada" },
];

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative overflow-hidden border-t border-paper/[.06] py-24 md:py-36">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(60%_60%_at_75%_50%,black,transparent)]" />
      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal>
            <SectionLabel index="01">Quem somos</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="sobre-title" className="mt-7 font-display text-[clamp(2.1rem,5.6vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.035em] text-balance">
              Tecnologia não deve apenas funcionar.{" "}
              <span className="text-mist">Deve transformar.</span>
            </h2>
          </Reveal>

          <div className="mt-10 space-y-6 text-[1.04rem] leading-relaxed text-fog md:mt-12">
            <Reveal delay={0.12}>
              <p className="text-paper/90">
                A <strong className="font-medium text-paper">CYBER DEEP CORE</strong> desenvolve estruturas digitais
                projetadas para conectar informações, simplificar processos e ampliar a capacidade operacional das
                empresas.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p>
                Combinamos desenvolvimento de software, arquitetura digital, infraestrutura tecnológica e inteligência
                aplicada para transformar necessidades empresariais em soluções funcionais, integradas e preparadas para
                evoluir.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="border-l border-signal/60 pl-5 font-display text-lg leading-snug text-paper md:text-xl">
                Cada projeto nasce de uma necessidade real. Cada solução é construída com propósito, precisão e visão de
                futuro.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.24}>
            <dl className="mt-12 grid grid-cols-2 border-t border-paper/[.08]">
              {facets.map((f, i) => (
                <div key={f.k} className={`border-b border-paper/[.08] py-5 ${i % 2 === 0 ? "pr-4" : "border-l border-paper/[.08] pl-5"}`}>
                  <dt className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-signal/90">{f.k}</dt>
                  <dd className="mt-1.5 text-sm text-fog">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:pl-8">
          <Reveal delay={0.1} className="lg:sticky lg:top-28">
            <div className="relative">
              <CoreDiagram />
              <p className="mt-4 text-center font-mono text-[0.62rem] uppercase tracking-[0.22em] text-mist">
                Fig. 01 — Estrutura integrada em camadas
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
