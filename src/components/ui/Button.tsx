import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "outline";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-6 h-12 text-[0.72rem] font-mono font-medium tracking-[0.18em] uppercase transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] select-none disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-paper text-void hover:bg-white hover:shadow-[0_0_0_1px_rgba(77,141,255,.6),0_12px_40px_-8px_rgba(77,141,255,.55)]",
  outline: "border border-paper/20 text-paper hover:border-signal/70 hover:bg-signal/[.06]",
  ghost: "text-paper hover:text-signal-soft",
};

function Arrow() {
  return (
    <span aria-hidden="true" className="relative inline-flex h-3 w-3 overflow-hidden">
      <svg viewBox="0 0 12 12" className="absolute inset-0 h-3 w-3 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-full">
        <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" fill="none" />
      </svg>
      <svg viewBox="0 0 12 12" className="absolute inset-0 h-3 w-3 -translate-x-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0">
        <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" fill="none" />
      </svg>
    </span>
  );
}

type Common = { variant?: Variant; arrow?: boolean; children: ReactNode; className?: string };

export function ButtonLink({
  variant = "primary",
  arrow = true,
  className,
  children,
  ...props
}: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link className={cn(base, variants[variant], className)} {...props}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </Link>
  );
}

export function ButtonAnchor({
  variant = "primary",
  arrow = true,
  className,
  children,
  ...props
}: Common & Omit<ComponentProps<"a">, "className" | "children">) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </a>
  );
}

export function Button({
  variant = "primary",
  arrow = true,
  className,
  children,
  ...props
}: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </button>
  );
}
