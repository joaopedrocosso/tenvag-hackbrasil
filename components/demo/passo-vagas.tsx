"use client"

import * as React from "react"
import { AVISO_CALCULO, persona, vagas } from "@/lib/dados"
import { priorizar, type RequisitoAvaliado } from "@/lib/aderencia"
import { Selo } from "@/components/selo"

const GRUPOS: { chave: RequisitoAvaliado["situacao"]; titulo: string; cor: string }[] = [
  { chave: "atendido", titulo: "Atendidos", cor: "#14472F" },
  { chave: "parcial", titulo: "Parcialmente atendidos", cor: "#8A5D0E" },
  { chave: "nao_atendido", titulo: "Não atendidos", cor: "#A04A2E" },
]

export function PassoVagas({ vagaId, aoAbrir, aoPreparar }: { vagaId: string | null; aoAbrir: (id: string) => void; aoPreparar: (id: string) => void }) {
  const lista = React.useMemo(() => priorizar(vagas, persona), [])
  const aberta = lista.find((v) => v.id === vagaId) ?? lista[0]

  return (
    <section aria-labelledby="t-vagas" className="anima-subir flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="t-vagas" className="font-serif text-[34px] font-normal">
          3 vagas, da mais aderente à menos
        </h2>
        <span className="font-mono text-[11.5px] text-texto-3">{AVISO_CALCULO}</span>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <ul className="flex flex-col gap-3">
          {lista.map((v, i) => {
            const sel = v.id === aberta.id
            return (
              <li key={v.id}>
                <button
                  type="button"
                  onClick={() => aoAbrir(v.id)}
                  aria-pressed={sel}
                  className={`w-full rounded-2xl border bg-superficie p-4 text-left transition-shadow ${sel ? "border-marca shadow-[inset_3px_0_0_#14472F]" : "border-linha hover:border-texto-3"}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      {i === 0 && <span className="mb-1 inline-block rounded-full bg-menta-clara px-2 py-0.5 text-[11px] font-bold text-marca">Recomendada</span>}
                      <p className="text-[16px] leading-snug font-bold">{v.titulo}</p>
                      <p className="text-[13.5px] text-texto-2">
                        {v.empresa} · {v.local}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3 border-t border-linha pt-2.5 text-[12.5px] text-texto-3">
                    <span>
                      via {v.fonte} · {v.publicada}
                      {v.candidaturaAutomatica ? " · candidatura pela Tenvag" : ""}
                    </span>
                    <Selo a={v.aderencia} />
                  </div>
                </button>
              </li>
            )
          })}
        </ul>

        <article aria-labelledby="t-detalhe" className="flex flex-col gap-4 rounded-2xl border border-linha bg-superficie p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 id="t-detalhe" className="font-serif text-[28px] leading-tight font-normal">
                {aberta.titulo}
              </h3>
              <p className="text-[14px] text-texto-2">
                {aberta.empresa} · {aberta.local} · {aberta.salario}
              </p>
            </div>
            <Selo a={aberta.aderencia} grande />
          </div>
          <p className="text-[14px] leading-relaxed text-texto-2">{aberta.resumo}</p>

          <div className="grid gap-3 sm:grid-cols-3">
            {GRUPOS.map((g) => {
              const itens = aberta.aderencia.requisitos.filter((r) => r.situacao === g.chave)
              return (
                <div key={g.chave} className="rounded-xl bg-papel p-3">
                  <p className="text-[13px] font-extrabold" style={{ color: g.cor }}>
                    {g.titulo} · {itens.length}
                  </p>
                  <ul className="mt-1.5 flex flex-col gap-1.5">
                    {itens.length === 0 && <li className="text-[12.5px] text-texto-3">Nenhum</li>}
                    {itens.map((r) => (
                      <li key={r.nome} className="text-[13px]">
                        <span className="font-semibold">{r.nome}</span>
                        <span className="text-texto-3">{r.obrigatorio ? " · obrigatório" : " · desejável"}</span>
                        {r.evidencia && <span className="block text-[11.5px] text-texto-3">{r.evidencia}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          <div className="rounded-xl border border-linha p-3 text-[13.5px]">
            <p className="font-extrabold">Por que essa nota</p>
            <p className="mt-1 text-texto-2">{aberta.aderencia.justificativa}</p>
            <ul className="mt-2 flex flex-col gap-1 text-[12.5px] text-texto-3">
              <li>Requisitos: {aberta.aderencia.base}% (obrigatório vale 2, desejável vale 1, parcial vale metade)</li>
              {aberta.aderencia.fatores.map((f) => (
                <li key={f.nome}>
                  {f.nome}: {f.efeito === 0 ? "sem ajuste" : `${f.efeito} pontos`} · {f.explicacao}
                </li>
              ))}
            </ul>
            <p className="mt-2 font-mono text-[11px] text-texto-3">{AVISO_CALCULO}</p>
          </div>

          {aberta.candidaturaAutomatica && aberta.aderencia.faixa !== "baixa" ? (
            <button type="button" onClick={() => aoPreparar(aberta.id)} className="h-12 self-start rounded-xl bg-marca px-6 text-[15px] font-extrabold text-white hover:bg-marca-escura">
              Preparar candidatura →
            </button>
          ) : (
            <p className="rounded-xl bg-papel p-3 text-[13.5px] text-texto-2">
              {aberta.aderencia.faixa === "baixa" ? "Aderência baixa: a Tenvag não prioriza esta vaga para candidatura automática." : "Esta vaga não tem candidatura pela Tenvag nesta demonstração."}
            </p>
          )}
        </article>
      </div>
    </section>
  )
}
