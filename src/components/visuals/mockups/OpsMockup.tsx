import { BrowserFrame, IllustrativeTag } from "./Frame";

const columns = [
  { t: "Aberto", items: ["OT-0142 · Inspeção", "OT-0145 · Instalação"] },
  { t: "Em execução", items: ["OT-0139 · Manutenção", "OT-0141 · Vistoria", "OT-0143 · Ajuste"] },
  { t: "Validação", items: ["OT-0136 · Instalação"] },
  { t: "Concluído", items: ["OT-0131 · Inspeção", "OT-0133 · Reparo"] },
];

export function OpsMockup() {
  return (
    <div className="relative">
      <BrowserFrame url="flowgrid.concept / ordens">
        <div className="space-y-3 p-3 pr-3 text-[0.55rem] sm:p-4 sm:pr-[30%] sm:text-[0.6rem]">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono uppercase tracking-[0.18em] text-mist">Gestão operacional</p>
              <p className="mt-0.5 font-display text-[0.85rem] text-paper sm:text-sm">Fluxo de ordens de trabalho</p>
            </div>
            <IllustrativeTag />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {columns.map((c, ci) => (
              <div key={c.t} className="rounded-md border border-paper/[.07] bg-paper/[.02] p-1.5">
                <div className="mb-1.5 flex items-center justify-between px-0.5 text-mist">
                  <span>{c.t}</span>
                  <span className="font-mono">{c.items.length}</span>
                </div>
                <div className="space-y-1.5">
                  {c.items.map((it, i) => (
                    <div
                      key={it}
                      className={`rounded border p-1.5 ${ci === 1 && i === 0 ? "border-signal/50 bg-signal/10" : "border-paper/[.06] bg-void/60"}`}
                    >
                      <p className="text-fog">{it}</p>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="h-1 w-8 overflow-hidden rounded-full bg-paper/10">
                          <span className="block h-full bg-signal" style={{ width: `${25 + ci * 25}%` }} />
                        </span>
                        <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["Automação: notificar responsável", "Integração: ERP", "SLA monitorado"].map((t) => (
              <span key={t} className="rounded-full border border-paper/10 px-2 py-0.5 text-mist">
                <i className="mr-1 inline-block h-1 w-1 rounded-full bg-signal align-middle" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </BrowserFrame>

      {/* Telefone sobreposto */}
      <div className="absolute -bottom-6 right-3 hidden w-[27%] rounded-[1.4rem] border border-paper/15 bg-[#0B0E13] p-1.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] sm:block">
        <div className="overflow-hidden rounded-[1.1rem] border border-paper/[.06] bg-void text-[0.5rem]">
          <div className="mx-auto mt-1.5 h-1 w-8 rounded-full bg-paper/15" />
          <div className="p-2">
            <p className="font-mono uppercase tracking-[0.14em] text-mist">Campo</p>
            <p className="mt-0.5 font-display text-[0.7rem] text-paper">OT-0139</p>
            <div className="mt-2 space-y-1">
              {["Checklist", "Fotos", "Assinatura"].map((s, i) => (
                <div key={s} className="flex items-center justify-between rounded border border-paper/[.07] px-1.5 py-1">
                  <span className="text-fog">{s}</span>
                  <span className={`h-2 w-2 rounded-sm border ${i < 2 ? "border-signal bg-signal" : "border-paper/30"}`} />
                </div>
              ))}
            </div>
            <div className="mt-2 rounded bg-paper py-1 text-center font-mono uppercase tracking-[0.12em] text-void">Concluir etapa</div>
          </div>
        </div>
      </div>
    </div>
  );
}
