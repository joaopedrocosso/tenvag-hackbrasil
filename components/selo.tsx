import type { Aderencia } from "@/lib/aderencia"

const CORES = {
  alta: { tinta: "#14472F", fundo: "#E8F1EA", borda: "#CFE3D5" },
  média: { tinta: "#8A5D0E", fundo: "#FDF4E3", borda: "#F0DDB6" },
  baixa: { tinta: "#A04A2E", fundo: "#FBEFE9", borda: "#F0D3C7" },
} as const

/** Selo de aderência: anel + percentual + faixa, como na Tenvag. */
export function Selo({ a, grande = false }: { a: Aderencia; grande?: boolean }) {
  const c = CORES[a.faixa]
  const r = 7
  const circ = 2 * Math.PI * r
  const tam = grande ? 22 : 13
  return (
    <span
      role="img"
      aria-label={`Aderência ${a.percentual}% (${a.faixa})`}
      className={`inline-flex items-center gap-1.5 rounded-full border ${grande ? "h-9 px-3" : "h-6 pr-2 pl-1.5"}`}
      style={{ background: c.fundo, borderColor: c.borda, color: c.tinta }}
    >
      <svg width={tam} height={tam} viewBox="0 0 18 18" aria-hidden="true" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="9" cy="9" r={r} fill="none" stroke={c.borda} strokeWidth="3" />
        <circle cx="9" cy="9" r={r} fill="none" stroke={c.tinta} strokeWidth="3" strokeLinecap="round" strokeDasharray={`${((circ * a.percentual) / 100).toFixed(1)} ${circ.toFixed(1)}`} />
      </svg>
      <span className={`font-extrabold tabular-nums ${grande ? "text-lg" : "text-[12.5px]"}`}>{a.percentual}%</span>
      <span className={`font-semibold ${grande ? "text-sm" : "text-[11px]"}`}>{a.faixa}</span>
    </span>
  )
}
