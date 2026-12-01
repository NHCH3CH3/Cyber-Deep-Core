import { cn } from "@/lib/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={cn("h-7 w-7", className)}>
      <path d="M16 1.5 30.5 16 16 30.5 1.5 16 16 1.5Z" stroke="currentColor" strokeOpacity=".55" strokeWidth="1" />
      <path d="M16 7.5 24.5 16 16 24.5 7.5 16 16 7.5Z" stroke="currentColor" strokeOpacity=".85" strokeWidth="1" />
      <path d="M16 12.5 19.5 16 16 19.5 12.5 16 16 12.5Z" fill="#4D8DFF" />
      <path d="M16 1.5v6M16 24.5v6M1.5 16h6M24.5 16h6" stroke="currentColor" strokeOpacity=".35" strokeWidth="1" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-paper", className)}>
      <LogoMark />
      <span className="font-display text-[0.8rem] font-medium tracking-[0.28em] leading-none">
        CYBER<span className="text-mist"> DEEP </span>CORE
      </span>
    </span>
  );
}
