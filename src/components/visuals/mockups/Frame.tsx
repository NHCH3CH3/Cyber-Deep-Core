import type { ReactNode } from "react";

export function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-paper/10 bg-[#0B0E13] shadow-[0_40px_120px_-40px_rgba(0,0,0,.9),0_0_0_1px_rgba(77,141,255,.06)]">
      <div className="flex items-center gap-3 border-b border-paper/[.07] px-3 py-2">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-paper/15" />
          <span className="h-2 w-2 rounded-full bg-paper/15" />
          <span className="h-2 w-2 rounded-full bg-paper/15" />
        </div>
        <div className="mx-auto flex h-5 max-w-[60%] flex-1 items-center justify-center rounded bg-paper/[.04] font-mono text-[0.55rem] text-mist">
          {url}
        </div>
        <span className="w-8" />
      </div>
      {children}
    </div>
  );
}

export function IllustrativeTag() {
  return (
    <span className="rounded-sm border border-paper/15 bg-void/80 px-1.5 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-mist">
      Dados ilustrativos
    </span>
  );
}

/** Gera um path de área/linha a partir de valores normalizados (0–1). */
export function linePath(values: number[], w: number, h: number, close = false) {
  const step = w / (values.length - 1);
  const pts = values.map((v, i) => [i * step, h - v * h] as const);
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C${cx} ${y0} ${cx} ${y1} ${x1} ${y1}`;
  }
  if (close) d += ` L${w} ${h} L0 ${h} Z`;
  return d;
}
