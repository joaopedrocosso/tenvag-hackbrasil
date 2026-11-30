"use client"

import Link from "next/link"
import { AVISO_FINAL, vagas } from "@/lib/dados"
import { useDemo } from "@/components/estado-demo"

export function PassoResultado() {
  const { estado, reiniciar } = useDemo()
  const ex = estado.execucao
  if (!ex) {
    return (
      <div role="alert" className="rounded-2xl border border-linha bg-superficie p-5 text-[14.5px]">
        Nenhuma execução registrada ainda. Volte ao passo 3 para preparar a candidatura.
      </div>
    )
  }
  const vaga = vagas.find((v) => v.id === estado.vagaId) ?? vagas[0]

  const baixar = () => {
    const log = { ambiente: "demonstração controlada", aviso: AVISO_FINAL, vaga: { titulo: vaga.titulo, empresa: vaga.empresa }, ...ex }
    const url = URL.createObjectURL(new Blob([JSON.stringify(log, null, 2)], { type: "application/json" }))
    const a = document.createElement("a")
    a.href = url
    a.download = `${ex.id}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section aria-labelledby="t-resultado" className="anima-subir flex flex-col gap-4">
      <div className="rounded-2xl bg-noite p-5 text-[#EDEAE0]">
        <p className="font-mono text-[11px] tracking-widest text-[#8A9A90] uppercase">Resultado</p>
        <h2 id="t-resultado" className="mt-1 font-serif text-[34px] leading-tight font-normal text-white">
          ✓ {ex.estado}
        </h2>
        <p className="text-[14px] text-[#AEBBB3]">
          {vaga.titulo} · {vaga.empresa}
        </p>
        <dl className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["Data e horário (Brasília)", ex.quando],
            ["Identificador da execução", ex.id],
            ["Protocolo do Portal Exemplo", ex.protocolo],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[12px] text-[#8A9A90]">{k}</dt>
              <dd className="font-mono text-[15px] font-bold text-menta">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="rounded-xl border border-ambar-borda bg-ambar px-4 py-3 text-[14px] font-bold text-ambar-texto">{AVISO_FINAL}</p>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-linha bg-superficie p-4">
          <h3 className="text-[15px] font-extrabold">Intervenções realizadas</h3>
          <ul className="mt-2 text-[14px]">
            {ex.intervencoes.map((i) => (
              <li key={i.rotulo}>
                {i.rotulo}: <strong>{i.valor}</strong> <span className="text-texto-3">(informado pela pessoa)</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-4 text-[15px] font-extrabold">Evidência</h3>
          <p className="mt-1 text-[13.5px] text-texto-2">Recibo simulado do Portal Exemplo com o protocolo {ex.protocolo} e o registro completo da execução.</p>
          <button type="button" onClick={baixar} className="mt-3 h-11 rounded-xl border border-marca px-4 text-[14px] font-bold text-marca hover:bg-menta-clara">
            Baixar registro (JSON)
          </button>
        </div>
        <div className="rounded-2xl border border-linha bg-superficie p-4">
          <h3 className="text-[15px] font-extrabold">Respostas utilizadas</h3>
          <ul className="mt-2 flex flex-col gap-2">
            {ex.respostas.map((r) => (
              <li key={r.rotulo} className="text-[13px]">
                <span className="text-texto-3">{r.rotulo}</span>
                <span className="block font-semibold">{r.valor.length > 140 ? `${r.valor.slice(0, 140)}…` : r.valor}</span>
                <span className="text-[11.5px] text-marca">{r.fontes.join(" · ")}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/candidaturas" className="inline-flex h-12 items-center rounded-xl bg-marca px-6 text-[15px] font-extrabold text-white hover:bg-marca-escura">
          Ver na central de candidaturas →
        </Link>
        <button type="button" onClick={reiniciar} className="h-12 rounded-xl border border-linha bg-superficie px-5 text-[14.5px] font-bold">
          Reiniciar demonstração
        </button>
      </div>
    </section>
  )
}
