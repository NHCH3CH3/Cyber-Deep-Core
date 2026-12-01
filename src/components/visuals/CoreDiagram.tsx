/** Diagrama do "núcleo": camadas concêntricas que representam a pilha integrada. */
const layers = [
  { r: 200, label: "INTERFACE · EXPERIÊNCIA", dash: "2 6", spin: "animate-spin-slower" },
  { r: 156, label: "APLICAÇÕES · SISTEMAS", dash: "", spin: "animate-spin-slow" },
  { r: 112, label: "DADOS · INTEGRAÇÕES", dash: "1 4", spin: "animate-spin-slower" },
  { r: 68, label: "INFRAESTRUTURA", dash: "", spin: "" },
];

export function CoreDiagram() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <svg viewBox="-250 -250 500 500" className="h-full w-full" role="img" aria-label="Diagrama em camadas: infraestrutura no núcleo, seguida de dados e integrações, aplicações e sistemas, e interface e experiência.">
        <defs>
          <radialGradient id="core-glow">
            <stop offset="0%" stopColor="#4D8DFF" stopOpacity=".55" />
            <stop offset="40%" stopColor="#2F6BFF" stopOpacity=".12" />
            <stop offset="100%" stopColor="#2F6BFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="arc-grad" x1="0" x2="1">
            <stop offset="0%" stopColor="#4D8DFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#7FB0FF" stopOpacity="1" />
          </linearGradient>
          {layers.map((l) => (
            <path key={l.r} id={`lp-${l.r}`} d={`M ${-(l.r - 11)} 0 A ${l.r - 11} ${l.r - 11} 0 1 1 ${l.r - 11} 0`} />
          ))}
        </defs>

        {/* eixos */}
        <g stroke="#F5F7FA" strokeOpacity=".06">
          <line x1="-245" y1="0" x2="245" y2="0" />
          <line x1="0" y1="-245" x2="0" y2="245" />
          <line x1="-173" y1="-173" x2="173" y2="173" />
          <line x1="-173" y1="173" x2="173" y2="-173" />
        </g>

        <circle r="150" fill="url(#core-glow)" />

        {layers.map((l, i) => (
          <g key={l.r} className={`origin-center ${l.spin}`} style={{ transformBox: "fill-box" }}>
            <circle r={l.r} fill="none" stroke="#F5F7FA" strokeOpacity={0.1 + i * 0.05} strokeDasharray={l.dash || undefined} />
            {/* arco ativo */}
            <circle
              r={l.r}
              fill="none"
              stroke="url(#arc-grad)"
              strokeWidth="1.5"
              strokeDasharray={`${l.r * 0.9} ${l.r * 6}`}
              transform={`rotate(${i * 70})`}
            />
            {/* nós */}
            {[0, 1, 2].map((k) => {
              const a = ((k * 120 + i * 37) * Math.PI) / 180;
              return (
                <g key={k} transform={`translate(${Math.cos(a) * l.r} ${Math.sin(a) * l.r})`}>
                  <rect x="-3" y="-3" width="6" height="6" fill="#08090C" stroke={k === 0 ? "#4D8DFF" : "#8A94A6"} transform="rotate(45)" />
                </g>
              );
            })}
          </g>
        ))}

        {/* rótulos (estáticos para leitura) */}
        {layers.map((l) => (
          <text key={l.r} fontFamily="var(--font-jetbrains)" fontSize="7.5" letterSpacing="2" fill="#8A94A6" dominantBaseline="middle">
            <textPath href={`#lp-${l.r}`} startOffset="50%" textAnchor="middle">
              {l.label}
            </textPath>
          </text>
        ))}

        {/* núcleo */}
        <g>
          <path d="M0 -26 L26 0 L0 26 L-26 0 Z" fill="#0B0E13" stroke="#F5F7FA" strokeOpacity=".5" />
          <path d="M0 -12 L12 0 L0 12 L-12 0 Z" fill="#4D8DFF" />
          <circle r="34" fill="none" stroke="#4D8DFF" strokeOpacity=".35" className="animate-pulse-dot" />
        </g>
      </svg>
    </div>
  );
}
