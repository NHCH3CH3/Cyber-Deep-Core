import { differentials } from "@/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/cn";

export function Differentials() {
  const [first, ...rest] = differentials;
  return (
    <section id="diferenciais" aria-labelledby="dif-title" className="relative border-t border-paper/[.06] bg-graphite/40 py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          id="dif-title"
          index="06"
          label="Diferenciais"
          title={
            <>
              Construído para ir além <span className="text-mist">do convencional.</span>
            </>
          }
        />

        <ul className="mt-14 grid gap-3 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          <Reveal as="li" className="sm:col-span-2 lg:row-span-2">
            <SpotlightCard className="group relative h-full min-h-[20rem] overflow-hidden rounded-2xl border border-paper/[.08] bg-void p-7 md:p-10">
              <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(80%_70%_at_100%_0%,black,transparent)]" />
              <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute -right-10 -top-10 h-64 w-64 text-paper/[.12] transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-45 md:h-80 md:w-80">
                {[90, 66, 42, 18].map((r) => (
                  <path key={r} d={`M100 ${100 - r} L${100 + r} 100 L100 ${100 + r} L${100 - r} 100Z`} fill="none" stroke="currentColor" />
                ))}
                <path d="M100 92 L108 100 L100 108 L92 100Z" fill="#4D8DFF" />
              </svg>
              <div className="relative flex h-full flex-col justify-end">
                <span className="font-mono text-xs text-signal">01</span>
                <h3 className="mt-4 max-w-md font-display text-[clamp(2rem,4.4vw,3.4rem)] font-medium leading-[1] tracking-[-0.035em]">
                  {first.title}.
                </h3>
                <p className="mt-4 max-w-sm text-lg leading-snug text-fog">{first.body}</p>
              </div>
            </SpotlightCard>
          </Reveal>

          {rest.map((d, i) => (
            <Reveal as="li" key={d.title} delay={(i % 4) * 0.05} y={16}>
              <SpotlightCard
                className={cn(
                  "group h-full rounded-2xl border border-paper/[.08] bg-void p-6 transition-colors duration-500 hover:bg-graphite md:p-7",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-mist transition-colors group-hover:text-signal">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 border border-paper/30 transition-all duration-500 group-hover:border-signal group-hover:bg-signal" />
                </div>
                <h3 className="mt-10 font-display text-xl font-medium leading-tight tracking-[-0.015em]">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{d.body}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
