"use client"

import * as React from "react"
import { formulario, persona, vagas } from "@/lib/dados"
import { dataHoraBrasilia, montarRespostas, novoIdDeExecucao, type Resposta } from "@/lib/candidatura"
import { useDemo, type Execucao } from "@/components/estado-demo"

type Fase = "preparar" | "revisar" | "executando"

const ETAPAS_DA_EXECUCAO = ["Abrindo o formulário no Portal Exemplo", "Preenchendo as respostas", "Validando campos obrigatórios", "Enviando e aguardando confirmação"]

const mascararMoeda = (v: string) => {
  const d = v.replace(/\D/g, "").replace(/^0+/, "").slice(0, 6)
  return d ? Number(d).toLocaleString("pt-BR") : ""
}

function Fontes({ fontes }: { fontes: string[] }) {
  return (
    <span className="mt-1 flex flex-wrap gap-1.5">
      {fontes.map((f) => (
        <span key={f} className="rounded-md bg-menta-clara px-1.5 py-0.5 text-[11px] font-semibold text-marca">
          {f}
        </span>
      ))}
    </span>
  )
}

export function PassoCandidatura() {
  const { estado, atualizar } = useDemo()
  const vaga = vagas.find((v) => v.id === (estado.vagaId ?? formulario.vagaId)) ?? vagas[0]
  const base = React.useMemo(() => montarRespostas(formulario.perguntas, persona, vaga.empresa, vaga.requisitos.map((r) => r.nome)), [vaga])
  const [fase, setFase] = React.useState<Fase>("preparar")
  const [erro, setErro] = React.useState<string | null>(null)
  const [passo, setPasso] = React.useState(0)
  const pendenteRef = React.useRef<HTMLInputElement>(null)

  const respostas: Resposta[] = base.map((r) => {
    if (r.perguntaId === "pretensao" && estado.pretensao) return { ...r, valor: `R$ ${estado.pretensao}`, estado: "preenchida", fontes: ["Informado por você agora"] }
    if (estado.editadas[r.perguntaId] != null) return { ...r, valor: estado.editadas[r.perguntaId], fontes: [...r.fontes, "Editado por você"] }
    return r
  })
  const falta = respostas.filter((r) => r.estado === "requer_intervencao")

  const revisar = () => {
    if (falta.length) {
      setErro("Falta 1 resposta que só você pode dar.")
      pendenteRef.current?.focus()
      return
    }
    setErro(null)
    setFase("revisar")
  }

  const executar = () => {
    setFase("executando")
    setPasso(0)
    let i = 0
    const t = window.setInterval(() => {
      i += 1
      setPasso(i)
      if (i >= ETAPAS_DA_EXECUCAO.length) {
        window.clearInterval(t)
        const id = novoIdDeExecucao()
        const execucao: Execucao = {
          id,
          quando: dataHoraBrasilia(new Date()),
          estado: "Enviada com confirmação",
          respostas: respostas.map((r) => ({ rotulo: r.rotulo, valor: r.valor ?? "", fontes: r.fontes })),
          intervencoes: [{ rotulo: "Pretensão salarial mensal (CLT)", valor: `R$ ${estado.pretensao}` }],
          protocolo: `PX-${id.slice(-6)}`,
        }
        atualizar({ execucao, etapa: 4 })
      }
    }, 900)
  }

  if (fase === "executando") {
    return (
      <section aria-labelledby="t-exec" className="anima-subir grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h2 id="t-exec" className="font-serif text-[32px] font-normal">
            Executando no ambiente controlado
          </h2>
          <ol aria-live="polite" className="flex flex-col gap-2.5">
            {ETAPAS_DA_EXECUCAO.map((e, i) => {
              const feito = i < passo
              const ativo = i === passo
              return (
                <li key={e} className={`flex items-center gap-3 text-[14.5px] ${feito || ativo ? "" : "opacity-40"}`}>
                  <span className={`grid h-6 w-6 place-items-center rounded-full border-2 text-[12px] font-bold ${feito ? "border-marca bg-marca text-white" : ativo ? "anima-pulso border-marca" : "border-linha"}`}>{feito ? "✓" : i + 1}</span>
                  <span className={ativo ? "font-bold" : ""}>{e}</span>
                </li>
              )
            })}
          </ol>
          <p className="text-[12.5px] text-texto-3">O formulário ao lado é um portal simulado dentro da própria aplicação. Nenhum site externo é acessado.</p>
        </div>
        <div aria-hidden="true" className="rounded-2xl border-2 border-dashed border-texto-3 bg-superficie p-4">
          <p className="font-mono text-[11px] font-bold tracking-widest text-texto-3 uppercase">Portal Exemplo · formulário simulado</p>
          <p className="mt-1 text-[15px] font-bold">
            {vaga.titulo} · {vaga.empresa}
          </p>
          <div className="mt-3 flex flex-col gap-2">
            {respostas.map((r, i) => (
              <div key={r.perguntaId} className="text-[12.5px]">
                <p className="text-texto-3">{r.rotulo}</p>
                <p className={`truncate rounded-md border px-2 py-1 transition-colors ${passo >= 2 || (passo === 1 && i < respostas.length / 2) ? "border-menta bg-menta-clara" : "border-linha text-transparent"}`}>{r.valor}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (fase === "revisar") {
    return (
      <section aria-labelledby="t-revisar" className="anima-subir flex flex-col gap-4">
        <h2 id="t-revisar" className="font-serif text-[32px] font-normal">
          Revise antes de executar
        </h2>
        <p className="text-[14.5px] text-texto-2">
          {vaga.titulo} · {vaga.empresa}. Nada é enviado sem esta revisão.
        </p>
        <dl className="divide-y divide-linha rounded-2xl border border-linha bg-superficie">
          {respostas.map((r) => (
            <div key={r.perguntaId} className="grid gap-1 p-3 sm:grid-cols-[240px_1fr]">
              <dt className="text-[13px] text-texto-3">{r.rotulo}</dt>
              <dd className="text-[14px] font-semibold">
                {r.valor}
                <Fontes fontes={r.fontes} />
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={executar} className="h-12 rounded-xl bg-marca px-6 text-[15px] font-extrabold text-white hover:bg-marca-escura">
            Executar candidatura controlada →
          </button>
          <button type="button" onClick={() => setFase("preparar")} className="h-12 rounded-xl border border-linha bg-superficie px-5 text-[14.5px] font-bold">
            Voltar e editar
          </button>
        </div>
      </section>
    )
  }

  return (
    <section aria-labelledby="t-prep" className="anima-subir flex flex-col gap-4">
      <div>
        <h2 id="t-prep" className="font-serif text-[32px] font-normal">
          Candidatura preparada para {vaga.empresa}
        </h2>
        <p className="text-[14.5px] text-texto-2">A Tenvag preencheu o formulário com o perfil. Confira a origem de cada resposta e responda o que falta.</p>
      </div>

      {falta.map((r) => (
        <div key={r.perguntaId} className="rounded-2xl border-2 border-ambar-borda bg-ambar p-4">
          <p className="font-mono text-[11px] font-bold tracking-widest text-ambar-texto uppercase">Requer intervenção</p>
          <label htmlFor="pendente" className="mt-1 block text-[16px] font-extrabold">
            {r.rotulo}
          </label>
          <p className="text-[13px] text-ambar-texto">{r.motivo}</p>
          <div className="mt-2 flex h-12 max-w-xs items-center gap-2 rounded-xl border border-ambar-borda bg-superficie px-3">
            <span className="font-mono text-texto-3">R$</span>
            <input
              id="pendente"
              ref={pendenteRef}
              inputMode="numeric"
              placeholder="0"
              value={estado.pretensao}
              aria-invalid={!!erro}
              aria-describedby={erro ? "erro-pendente" : undefined}
              onChange={(e) => atualizar({ pretensao: mascararMoeda(e.target.value) })}
              className="min-w-0 flex-1 bg-transparent font-mono text-[18px] font-bold outline-none"
            />
            <span className="text-[13px] text-texto-3">por mês</span>
          </div>
        </div>
      ))}
      {estado.pretensao && (
        <p className="rounded-xl bg-menta-clara px-3 py-2 text-[13.5px] font-semibold text-marca">✓ Pretensão informada por você: R$ {estado.pretensao}. Ela vale só para esta candidatura.</p>
      )}

      <ul className="divide-y divide-linha rounded-2xl border border-linha bg-superficie">
        {respostas
          .filter((r) => r.perguntaId !== "pretensao")
          .map((r) => (
            <li key={r.perguntaId} className="p-3">
              <p className="text-[13px] text-texto-3">
                {r.rotulo}
                {r.estado === "gerada" && <span className="ml-2 rounded bg-papel px-1.5 py-0.5 text-[11px] font-bold text-texto-2">resposta aberta personalizada</span>}
              </p>
              {r.tipo === "aberta" ? (
                <textarea
                  aria-label={r.rotulo}
                  rows={5}
                  value={r.valor ?? ""}
                  onChange={(e) => atualizar({ editadas: { ...estado.editadas, [r.perguntaId]: e.target.value } })}
                  className="mt-1 w-full rounded-xl border border-linha p-2.5 text-[14px] leading-relaxed"
                />
              ) : (
                <p className="text-[14.5px] font-semibold">{r.valor}</p>
              )}
              <Fontes fontes={r.fontes} />
            </li>
          ))}
      </ul>

      {erro && (
        <p id="erro-pendente" role="alert" className="rounded-xl bg-erro-fundo px-3 py-2 text-[13.5px] font-bold text-erro">
          {erro}
        </p>
      )}
      <button type="button" onClick={revisar} className={`h-12 self-start rounded-xl px-6 text-[15px] font-extrabold ${falta.length ? "border border-ambar-borda bg-ambar text-ambar-texto" : "bg-marca text-white hover:bg-marca-escura"}`}>
        {falta.length ? "Falta a pretensão salarial ↑" : "Revisar candidatura →"}
      </button>
    </section>
  )
}
