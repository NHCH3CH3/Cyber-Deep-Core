import { solutions } from "@/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SolutionIcon } from "@/components/visuals/SolutionIcons";

export function Solutions() {
  return (
    <section id="solucoes" aria-labelledby="solucoes-title" className="relative border-t border-paper/[.06] bg-graphite/40 py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          id="solucoes-title"
          index="02"
          label="Soluções"
          title={
            <>
              Oito frentes. <span className="text-mist">Uma única estrutura.</span>
            </>
          }
          intro="Cada frente pode atuar de forma independente ou como parte de um ecossistema integrado — desenhado a partir da realidade da sua operação."
        />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-paper/[.08] bg-paper/[.08] sm:grid-cols-2 xl:grid-cols-4 md:mt-20">
          {solutions.map((s, i) => (
            <li key={s.id} className="bg-void">
              <Reveal delay={(i % 4) * 0.06} y={18} className="h-full">
              <SpotlightCard className="group h-full">
                <article
                  id={s.id}
                  className="relative flex h-full min-h-[19rem] md:min-h-[21rem] flex-col p-7 transition-colors duration-500 group-hover:bg-graphite/60 md:p-8"
                >
                  <div className="flex items-start justify-between">
                    <SolutionIcon name={s.icon} className="h-11 w-11 text-paper/80 transition-colors duration-500 group-hover:text-paper" />
                    <span className="font-mono text-[0.68rem] tracking-[0.2em] text-mist transition-colors group-hover:text-signal">
                      {s.code}
                    </span>
                  </div>

                  <h3 className="mt-auto pt-14 font-display text-[1.45rem] font-medium leading-tight tracking-[-0.02em]">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-snug text-paper/85">{s.lead}</p>

                  {/* Descrição: sempre visível no mobile; revelada com elegância no desktop */}
                  <div className="grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(.16,1,.3,1)] lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-within:grid-rows-[1fr] lg:group-focus-within:opacity-100">
                    <p className="overflow-hidden pt-3 text-sm leading-relaxed text-mist">{s.body}</p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-px w-0 bg-signal transition-[width] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:w-full"
                  />
                </article>
              </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
