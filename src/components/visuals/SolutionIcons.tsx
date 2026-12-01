import type { SolutionIconKey } from "@/content";

const S = { stroke: "currentColor", strokeWidth: 1, fill: "none", vectorEffect: "non-scaling-stroke" as const };
const A = "text-signal transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)]";

/** Ícones proprietários em linha fina — cada um com um detalhe animado no hover do card (group). */
export function SolutionIcon({ name, className = "h-12 w-12" }: { name: SolutionIconKey; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

const icons: Record<SolutionIconKey, React.ReactNode> = {
  architecture: (
    <>
      <path d="M24 6 42 16v16L24 42 6 32V16L24 6Z" {...S} opacity=".5" />
      <path d="M24 6v36M6 16l18 10 18-10" {...S} opacity=".5" />
      <path d="M24 16l9 5v10l-9 5-9-5V21l9-5Z" {...S} className={`${A} group-hover:-translate-y-1`} />
      <circle cx="24" cy="26" r="1.6" fill="currentColor" className="text-signal" />
    </>
  ),
  software: (
    <>
      <rect x="6" y="9" width="36" height="30" rx="2" {...S} opacity=".5" />
      <path d="M6 15h36" {...S} opacity=".5" />
      <circle cx="10" cy="12" r=".9" fill="currentColor" opacity=".6" />
      <circle cx="13.5" cy="12" r=".9" fill="currentColor" opacity=".6" />
      <path d="m18 23-5 4 5 4M30 23l5 4-5 4" {...S} />
      <path d="m26 21-4 12" {...S} className={`${A} origin-center group-hover:rotate-12`} />
    </>
  ),
  bi: (
    <>
      <path d="M7 41h34M7 41V7" {...S} opacity=".5" />
      <rect x="12" y="28" width="5" height="13" {...S} opacity=".6" />
      <rect x="21" y="21" width="5" height="20" {...S} opacity=".6" />
      <rect x="30" y="14" width="5" height="27" {...S} className={`${A} origin-bottom group-hover:scale-y-110`} />
      <path d="M11 22 20 15l7 4 11-10" {...S} className={A} strokeDasharray="40" />
      <circle cx="38" cy="9" r="1.6" fill="currentColor" className="text-signal" />
    </>
  ),
  finance: (
    <>
      <circle cx="24" cy="24" r="17" {...S} opacity=".5" />
      <path d="M24 7a17 17 0 0 1 17 17H24V7Z" {...S} className={`${A} origin-[24px_24px] group-hover:-translate-y-0.5 group-hover:translate-x-0.5`} />
      <circle cx="24" cy="24" r="9" {...S} opacity=".35" />
      <path d="M24 24 12 36" {...S} opacity=".5" />
    </>
  ),
  infra: (
    <>
      {[8, 19, 30].map((y, i) => (
        <g key={y}>
          <rect x="8" y={y} width="32" height="9" rx="1" {...S} opacity={i === 1 ? 1 : 0.5} />
          <path d={`M13 ${y + 4.5}h10`} {...S} opacity=".5" />
          <circle cx="35" cy={y + 4.5} r="1.2" fill="currentColor" className={i === 1 ? "text-signal animate-pulse-dot" : "opacity-50"} />
        </g>
      ))}
      <path d="M24 39v4M16 43h16" {...S} opacity=".5" />
    </>
  ),
  web: (
    <>
      <circle cx="24" cy="24" r="17" {...S} opacity=".5" />
      <ellipse cx="24" cy="24" rx="7" ry="17" {...S} opacity=".5" />
      <path d="M7 24h34M10 15h28M10 33h28" {...S} opacity=".35" />
      <ellipse cx="24" cy="24" rx="17" ry="6" {...S} className={`${A} origin-center group-hover:rotate-[20deg]`} />
      <circle cx="41" cy="24" r="1.6" fill="currentColor" className="text-signal" />
    </>
  ),
  automation: (
    <>
      <circle cx="12" cy="12" r="4" {...S} />
      <circle cx="36" cy="12" r="4" {...S} opacity=".6" />
      <circle cx="12" cy="36" r="4" {...S} opacity=".6" />
      <circle cx="36" cy="36" r="4" {...S} />
      <path d="M16 12h16M12 16v16M36 16v16M16 36h16" {...S} opacity=".4" />
      <path d="M16 12h16M36 16v16M32 36H16" {...S} className="text-signal animate-dash" strokeDasharray="3 5" />
      <rect x="20" y="20" width="8" height="8" {...S} transform="rotate(45 24 24)" className={`${A} origin-center group-hover:rotate-[90deg]`} />
    </>
  ),
  brand: (
    <>
      <path d="M24 5 43 24 24 43 5 24 24 5Z" {...S} opacity=".5" />
      <path d="M24 13 35 24 24 35 13 24 24 13Z" {...S} className={`${A} origin-center group-hover:rotate-45`} />
      <path d="M24 20 28 24 24 28 20 24Z" fill="currentColor" className="text-signal" />
    </>
  ),
};
