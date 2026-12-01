import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function SectionLabel({ index, children, className }: { index: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span className="font-mono text-[0.6875rem] text-signal">{index}</span>
      <span className="h-px w-10 bg-paper/20" aria-hidden="true" />
      <span className="eyebrow">{children}</span>
    </div>
  );
}

export function SectionHeading({
  index,
  label,
  title,
  intro,
  className,
  id,
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-7">
        <Reveal>
          <SectionLabel index={index}>{label}</SectionLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            id={id}
            className="mt-7 font-display text-[clamp(2.1rem,6vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.035em] text-balance"
          >
            {title}
          </h2>
        </Reveal>
      </div>
      {intro && (
        <Reveal delay={0.16} className="max-w-xl text-[1.02rem] leading-relaxed text-fog lg:col-span-5 lg:pb-3">
          {intro}
        </Reveal>
      )}
    </div>
  );
}
