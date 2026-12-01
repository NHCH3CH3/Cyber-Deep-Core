import { BrowserFrame, IllustrativeTag, linePath } from "./Frame";

const series = [0.32, 0.38, 0.35, 0.46, 0.44, 0.52, 0.5, 0.61, 0.58, 0.66, 0.71, 0.69, 0.78];
const series2 = [0.22, 0.25, 0.3, 0.28, 0.33, 0.36, 0.34, 0.4, 0.43, 0.41, 0.47, 0.5, 0.52];
const bars = [0.62, 0.48, 0.81, 0.55, 0.7, 0.38];

export function DashboardMockup() {
  return (
    <BrowserFrame url="insight.concept / operações">
      <div className="flex text-[0.55rem] sm:text-[0.6rem]">
        <aside className="hidden w-[18%] shrink-0 border-r border-paper/[.06] p-3 sm:block" aria-hidden="true">
          <div className="mb-4 h-2 w-12 rounded-sm bg-paper/20" />
          {["Visão geral", "Unidades", "Operação", "Equipes", "Relatórios"].map((l, i) => (
            <div key={l} className={`mb-1.5 rounded px-2 py-1.5 ${i === 0 ? "bg-signal/15 text-signal-soft" : "text-mist"}`}>
              {l}
            </div>
          ))}
        </aside>
        <div className="flex-1 space-y-3 p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono uppercase tracking-[0.18em] text-mist">Painel consolidado</p>
              <p className="mt-0.5 font-display text-[0.85rem] text-paper sm:text-sm">Visão geral da operação</p>
            </div>
            <IllustrativeTag />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              ["Indicador A", "1.284", "+4,1%"],
              ["Indicador B", "92,6%", "+1,2pp"],
              ["Indicador C", "37", "−3"],
              ["Indicador D", "4,7 h", "−8%"],
            ].map(([k, v, d], i) => (
              <div key={k} className="rounded-md border border-paper/[.07] bg-paper/[.02] p-2">
                <p className="text-mist">{k}</p>
                <p className="mt-1 font-display text-[0.95rem] text-paper sm:text-base">{v}</p>
                <p className={i === 2 ? "text-fog" : "text-signal-soft"}>{d}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            <div className="rounded-md border border-paper/[.07] bg-paper/[.02] p-2 sm:col-span-2">
              <div className="flex justify-between text-mist">
                <span>Evolução mensal</span>
                <span className="flex gap-2">
                  <span className="flex items-center gap-1"><i className="h-1 w-2 bg-signal" />Atual</span>
                  <span className="flex items-center gap-1"><i className="h-1 w-2 bg-paper/30" />Base</span>
                </span>
              </div>
              <svg viewBox="0 0 300 90" className="mt-2 h-auto w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="dm-a" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#4D8DFF" stopOpacity=".35" />
                    <stop offset="1" stopColor="#4D8DFF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[0, 1, 2, 3].map((i) => (
                  <line key={i} x1="0" x2="300" y1={i * 30} y2={i * 30} stroke="#F5F7FA" strokeOpacity=".05" />
                ))}
                <path d={linePath(series, 300, 90, true)} fill="url(#dm-a)" />
                <path d={linePath(series2, 300, 90)} fill="none" stroke="#F5F7FA" strokeOpacity=".3" strokeDasharray="3 3" />
                <path d={linePath(series, 300, 90)} fill="none" stroke="#4D8DFF" strokeWidth="1.5" />
                <circle cx="300" cy={90 - series[series.length - 1] * 90} r="3" fill="#7FB0FF" />
              </svg>
            </div>
            <div className="rounded-md border border-paper/[.07] bg-paper/[.02] p-2">
              <p className="text-mist">Por unidade</p>
              <div className="mt-2 flex h-[72px] items-end gap-1.5">
                {bars.map((b, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div className={`w-full rounded-sm ${i === 2 ? "bg-signal" : "bg-paper/15"}`} style={{ height: `${b * 60}px` }} />
                    <span className="text-[0.45rem] text-mist">U{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden rounded-md border border-paper/[.07] bg-paper/[.02] sm:block">
            {[
              ["Unidade 01", "Em conformidade", "98%"],
              ["Unidade 02", "Atenção", "84%"],
              ["Unidade 03", "Em conformidade", "95%"],
            ].map(([u, s, p], i) => (
              <div key={u} className={`grid grid-cols-3 px-2 py-1.5 ${i ? "border-t border-paper/[.05]" : ""}`}>
                <span className="text-fog">{u}</span>
                <span className={s === "Atenção" ? "text-paper/70" : "text-mist"}>
                  <i className={`mr-1 inline-block h-1.5 w-1.5 rounded-full ${s === "Atenção" ? "bg-paper/60" : "bg-signal"}`} />
                  {s}
                </span>
                <span className="text-right text-paper">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
