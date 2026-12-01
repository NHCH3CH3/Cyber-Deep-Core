import { BrowserFrame, IllustrativeTag, linePath } from "./Frame";

const inflow = [0.5, 0.56, 0.52, 0.6, 0.64, 0.6, 0.7, 0.74, 0.72, 0.8];
const outflow = [0.42, 0.45, 0.47, 0.46, 0.5, 0.52, 0.51, 0.55, 0.54, 0.57];

const dre = [
  ["Receita bruta", "100,0%", ""],
  ["(−) Deduções", "−8,4%", "muted"],
  ["Receita líquida", "91,6%", "strong"],
  ["(−) Custos", "−46,2%", "muted"],
  ["Margem bruta", "45,4%", "strong"],
  ["(−) Despesas operacionais", "−27,9%", "muted"],
  ["Resultado operacional", "17,5%", "accent"],
];

export function FinanceMockup() {
  const circ = 2 * Math.PI * 26;
  const parts = [0.46, 0.28, 0.16, 0.1];
  let acc = 0;
  return (
    <BrowserFrame url="ledger.concept / financeiro">
      <div className="space-y-3 p-3 text-[0.55rem] sm:p-4 sm:text-[0.6rem]">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono uppercase tracking-[0.18em] text-mist">Inteligência financeira</p>
            <p className="mt-0.5 font-display text-[0.85rem] text-paper sm:text-sm">Fluxo de caixa & DRE gerencial</p>
          </div>
          <IllustrativeTag />
        </div>

        <div className="grid gap-2 sm:grid-cols-5">
          <div className="rounded-md border border-paper/[.07] bg-paper/[.02] p-2 sm:col-span-3">
            <div className="flex justify-between text-mist">
              <span>Projeção de caixa · 10 períodos</span>
              <span className="flex gap-2">
                <span className="flex items-center gap-1"><i className="h-1 w-2 bg-signal" />Entradas</span>
                <span className="flex items-center gap-1"><i className="h-1 w-2 bg-paper/40" />Saídas</span>
              </span>
            </div>
            <svg viewBox="0 0 300 110" className="mt-2 h-auto w-full" aria-hidden="true">
              <defs>
                <linearGradient id="fm-a" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#4D8DFF" stopOpacity=".28" />
                  <stop offset="1" stopColor="#4D8DFF" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={i} x1="0" x2="300" y1={i * 27.5} y2={i * 27.5} stroke="#F5F7FA" strokeOpacity=".05" />
              ))}
              <line x1="210" x2="210" y1="0" y2="110" stroke="#F5F7FA" strokeOpacity=".2" strokeDasharray="2 3" />
              <text x="214" y="10" fill="#8A94A6" fontSize="7" fontFamily="monospace">PROJEÇÃO</text>
              <path d={linePath(inflow, 300, 110, true)} fill="url(#fm-a)" />
              <path d={linePath(outflow, 300, 110)} fill="none" stroke="#F5F7FA" strokeOpacity=".4" />
              <path d={linePath(inflow, 300, 110)} fill="none" stroke="#4D8DFF" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="rounded-md border border-paper/[.07] bg-paper/[.02] p-2 sm:col-span-2">
            <p className="text-mist">Custos por centro</p>
            <div className="mt-2 flex items-center gap-3">
              <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0 -rotate-90" aria-hidden="true">
                <circle cx="32" cy="32" r="26" fill="none" stroke="#F5F7FA" strokeOpacity=".06" strokeWidth="8" />
                {parts.map((p, i) => {
                  const el = (
                    <circle
                      key={i}
                      cx="32"
                      cy="32"
                      r="26"
                      fill="none"
                      stroke={i === 0 ? "#4D8DFF" : `rgba(245,247,250,${0.5 - i * 0.12})`}
                      strokeWidth="8"
                      strokeDasharray={`${p * circ - 1.5} ${circ}`}
                      strokeDashoffset={-acc * circ}
                    />
                  );
                  acc += p;
                  return el;
                })}
              </svg>
              <ul className="space-y-1 text-mist">
                {["Operação", "Pessoas", "Tecnologia", "Outros"].map((l, i) => (
                  <li key={l} className="flex items-center gap-1.5">
                    <i className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-signal" : "bg-paper/40"}`} />
                    {l} <span className="text-fog">{Math.round(parts[i] * 100)}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-md border border-paper/[.07] bg-paper/[.02]">
          <div className="grid grid-cols-[1fr_auto] border-b border-paper/[.06] px-2 py-1.5 font-mono uppercase tracking-[0.14em] text-mist">
            <span>DRE gerencial</span>
            <span>% receita</span>
          </div>
          {dre.map(([k, v, t]) => (
            <div key={k} className="grid grid-cols-[1fr_auto] px-2 py-1">
              <span className={t === "muted" ? "pl-2 text-mist" : t === "accent" ? "text-signal-soft" : "text-fog"}>{k}</span>
              <span className={t === "accent" ? "text-signal-soft" : t === "strong" ? "text-paper" : "text-mist"}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}
