import { BrowserFrame, IllustrativeTag } from "./Frame";

export function WebMockup() {
  return (
    <BrowserFrame url="presence.concept">
      <div className="relative overflow-hidden text-[0.55rem] sm:text-[0.6rem]">
        <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_80%_20%,rgba(77,141,255,.22),transparent_60%)]" aria-hidden="true" />
        <div className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <div className="relative p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="h-2 w-14 rounded-sm bg-paper/70" />
            <div className="hidden gap-3 text-mist sm:flex">
              <span>Empresa</span>
              <span>Soluções</span>
              <span>Cases</span>
              <span>Contato</span>
            </div>
            <span className="rounded-full border border-paper/20 px-2 py-0.5 text-paper">Fale conosco</span>
          </div>

          <div className="mt-8 max-w-[70%] sm:mt-12">
            <IllustrativeTag />
            <p className="mt-3 font-display text-[1.15rem] leading-[1.05] tracking-[-0.03em] text-paper sm:text-[1.7rem]">
              Posicionamento claro. <span className="text-mist">Presença que converte.</span>
            </p>
            <p className="mt-2 max-w-[85%] text-mist">
              Estrutura institucional com captação qualificada, conteúdo gerenciável e integração direta ao CRM.
            </p>
            <div className="mt-4 flex gap-2">
              <span className="rounded-full bg-paper px-3 py-1 text-void">Solicitar proposta</span>
              <span className="rounded-full border border-paper/20 px-3 py-1 text-paper">Conhecer</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-2 sm:mt-10">
            {["Performance", "SEO técnico", "Integração CRM"].map((t, i) => (
              <div key={t} className="rounded-md border border-paper/[.08] bg-void/60 p-2 backdrop-blur">
                <span className={`block h-1 w-5 ${i === 0 ? "bg-signal" : "bg-paper/30"}`} />
                <p className="mt-2 text-fog">{t}</p>
                <span className="mt-1.5 block h-1 w-[80%] rounded bg-paper/10" />
                <span className="mt-1 block h-1 w-[55%] rounded bg-paper/10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
