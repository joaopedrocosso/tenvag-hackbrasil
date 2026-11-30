"use client"

import { useDemo } from "@/components/estado-demo"
import { PassoPerfil } from "@/components/demo/passo-perfil"
import { PassoVagas } from "@/components/demo/passo-vagas"
import { PassoCandidatura } from "@/components/demo/passo-candidatura"
import { PassoResultado } from "@/components/demo/passo-resultado"

const ETAPAS = ["Perfil", "Vagas", "Candidatura", "Resultado"] as const

export default function Demonstracao() {
  const { estado, atualizar, reiniciar, pronto } = useDemo()

  if (!pronto) {
    return (
      <div aria-busy="true" className="flex flex-col gap-4">
        <div className="h-10 w-2/3 animate-pulse rounded-xl bg-linha" />
        <div className="h-64 animate-pulse rounded-2xl bg-linha" />
      </div>
    )
  }

  const podeIr = (n: number) => n <= 2 || (n === 3 && !!estado.vagaId) || (n === 4 && !!estado.execucao)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ol aria-label="Progresso da demonstração" className="flex flex-wrap items-center gap-2">
          {ETAPAS.map((e, i) => {
            const n = (i + 1) as 1 | 2 | 3 | 4
            const atual = estado.etapa === n
            const feito = estado.etapa > n
            return (
              <li key={e} className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!podeIr(n)}
                  onClick={() => atualizar({ etapa: n })}
                  aria-current={atual ? "step" : undefined}
                  className={`flex h-10 items-center gap-2 rounded-full border px-3.5 text-[14px] font-bold disabled:cursor-not-allowed disabled:opacity-40 ${atual ? "border-marca bg-marca text-white" : feito ? "border-menta bg-menta-clara text-marca" : "border-linha bg-superficie"}`}
                >
                  <span className="font-mono">{feito ? "✓" : n}</span> {e}
                </button>
                {i < ETAPAS.length - 1 && <span aria-hidden="true" className="text-texto-3">→</span>}
              </li>
            )
          })}
        </ol>
        <button type="button" onClick={reiniciar} className="h-10 rounded-full border border-linha bg-superficie px-4 text-[13.5px] font-bold text-texto-2 hover:border-texto-3">
          ↺ Reiniciar demonstração
        </button>
      </div>

      {estado.etapa === 1 && <PassoPerfil aoContinuar={() => atualizar({ etapa: 2 })} />}
      {estado.etapa === 2 && <PassoVagas vagaId={estado.vagaId} aoAbrir={(id) => atualizar({ vagaId: id })} aoPreparar={(id) => atualizar({ vagaId: id, etapa: 3 })} />}
      {estado.etapa === 3 && <PassoCandidatura />}
      {estado.etapa === 4 && <PassoResultado />}
    </div>
  )
}
