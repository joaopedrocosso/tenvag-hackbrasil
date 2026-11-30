"use client"

import { persona } from "@/lib/dados"
import { origemDaCompetencia } from "@/lib/aderencia"

export function PassoPerfil({ aoContinuar }: { aoContinuar: () => void }) {
  return (
    <section aria-labelledby="t-perfil" className="anima-subir flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="t-perfil" className="font-serif text-[34px] leading-tight font-normal">
            {persona.nome}
          </h2>
          <p className="text-[15px] text-texto-2">
            {persona.titulo} · {persona.nivel} · {persona.anosDeExperiencia} anos · {persona.cidade} · prefere {persona.modalidadePreferida}
          </p>
        </div>
        <span className="rounded-full bg-menta-clara px-3 py-1 font-mono text-[12px] font-bold text-marca">Perfil analisado pela Tenvag</span>
      </div>

      <p className="max-w-[75ch] text-[15px] leading-relaxed">{persona.resumo}</p>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-linha bg-superficie p-5">
          <h3 className="mb-3 text-[15px] font-extrabold">Competências e de onde vieram</h3>
          <ul className="flex flex-col divide-y divide-linha">
            {persona.competencias.map((c) => (
              <li key={c.nome} className="flex items-center justify-between gap-3 py-2 text-[14px]">
                <span className="font-semibold">
                  {c.nome}
                  {c.parcial && <span className="ml-2 rounded bg-ambar px-1.5 py-0.5 text-[11px] font-bold text-ambar-texto">parcial</span>}
                </span>
                <span className="text-right text-[12.5px] text-texto-3">
                  {c.anos} {c.anos === 1 ? "ano" : "anos"} · {origemDaCompetencia(c, persona)}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-linha bg-superficie p-5">
            <h3 className="mb-3 text-[15px] font-extrabold">Experiências</h3>
            {persona.experiencias.map((e) => (
              <div key={e.id} className="border-t border-linha py-2.5 first:border-t-0 first:pt-0">
                <p className="text-[14.5px] font-bold">
                  {e.cargo} · {e.empresa}
                </p>
                <p className="text-[12.5px] text-texto-3">{e.periodo}</p>
                <p className="mt-1 text-[13.5px] text-texto-2">{e.descricao}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-ambar-borda bg-ambar p-5">
            <h3 className="text-[15px] font-extrabold text-ambar-texto">O que o perfil ainda não tem</h3>
            <p className="mt-1 text-[13.5px] text-ambar-texto">Pretensão salarial. Se uma vaga pedir, a Tenvag pergunta à pessoa em vez de inventar.</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button type="button" onClick={aoContinuar} className="h-12 rounded-xl bg-marca px-6 text-[15px] font-extrabold text-white hover:bg-marca-escura">
          Ver vagas priorizadas →
        </button>
      </div>
    </section>
  )
}
