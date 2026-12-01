"use client";

import { useEffect, useState } from "react";

/** Ano dinâmico: renderizado no build e atualizado no cliente (evita ano "congelado" em páginas estáticas). */
export function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
