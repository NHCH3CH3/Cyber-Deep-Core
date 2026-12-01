"use client";

import type { ComponentProps, PointerEvent } from "react";
import { cn } from "@/lib/cn";

/** Contêiner com borda/brilho que acompanha o cursor (ver .spotlight no CSS). */
export function SpotlightCard({ className, children, ...props }: ComponentProps<"div">) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div onPointerMove={onMove} className={cn("spotlight", className)} {...props}>
      {children}
    </div>
  );
}
