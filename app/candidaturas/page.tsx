"use client"

import Link from "next/link"
import { useDemo, type EstadoDaCandidatura } from "@/components/estado-demo"
import { vagas } from "@/lib/dados"

interface Linha {
  id: string
  cargo: string
  empresa: string
  estado: EstadoDaCandidatura
  quando: string
  detalhe: string
}

/** Exemplos fictícios fixos, para a central nunca abrir vazia. Só estados que a Tenvag consegue verificar. */
const EXEMPLOS: Linha[] = [
  { id: "TVG-DEMO-EX01", cargo: "Desenvolvedor(a) Front-end Pleno", empresa: "Trilho Educação (fictícia)", estado: "Requer intervenção", quando: "exemplo", detalhe: "Pergunta sobre portfólio sem resposta no perfil." },
  { id: "TVG-DEMO-EX02", cargo: "Desenvolvedor(a) React", empresa: "Loja Exemplo (fictícia)", estado: "Falhou", quando: "exemplo", detalhe: "O portal simulado ficou indisponível; nada foi enviado." },
  { id: "TVG-DEMO-EX03", cargo: "Engenheiro(a) de Dados Pleno", empresa: "Ferro & Aço Indústria (fictícia)", estado: "Não priorizada", quando: "exemplo", detalhe: "Aderência baixa ao perfil." },
]

const COR: Record<EstadoDaCandidatura, string> = {
  "Em preparação": "bg-papel text-texto-2",
  "Requer intervenção": "bg-ambar text-ambar-texto",
  "Enviada com confirmação": "bg-menta-clara text-marca",
  Falhou: "bg-erro-fundo text-erro",
  "Não priorizada": "bg-papel text-texto-3",
}

export default function Candidaturas() {
  const { estado, pronto } = useDemo()
  const vaga = vagas.find((v) => v.id === estado.vagaId) ?? vagas[0]
  const daDemo: Linha | null = estado.execucao
    ? { id: estado.execucao.id, cargo: vaga.titulo, empresa: vaga.empresa, estado: estado.execucao.estado, quando: estado.execucao.quando, detalhe: `Protocolo ${estado.execucao.protocolo} · ambiente controlado` }
    : estado.vagaId
      ? { id: "em andamento", cargo: vaga.titulo, empresa: vaga.empresa, estado: estado.pretensao ? "Em preparação" : "Requer intervenção", quando: "agora", detalhe: estado.pretensao ? "Pronta para revisão." : "Falta a pretensão salarial." }
      : null
  const linhas = [...(daDemo ? [daDemo] : []), ...EXEMPLOS]

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-serif text-[40px] leading-tight font-normal">Central de candidaturas</h1>
        <p className="max-w-[70ch] text-[14.5px] text-texto-2">
          Só estados que a Tenvag consegue verificar: em preparação, requer intervenção, enviada com confirmação, falhou e não priorizada. Retorno de empresa,
          entrevista ou contratação não aparecem aqui, porque não são verificáveis.
        </p>
      </div>
      {!pronto ? (
        <div aria-busy="true" className="h-48 animate-pulse rounded-2xl bg-linha" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-linha bg-superficie">
          <table className="w-full min-w-[640px] text-left text-[14px]">
            <thead className="border-b border-linha font-mono text-[11px] tracking-widest text-texto-3 uppercase">
              <tr>
                <th className="p-3">Vaga</th>
                <th className="p-3">Situação</th>
                <th className="p-3">Quando</th>
                <th className="p-3">Identificador</th>
              </tr>
            </thead>
            <tbody>
              {linhas.map((l) => (
                <tr key={l.id + l.cargo} className="border-b border-linha last:border-0">
                  <td className="p-3">
                    <p className="font-bold">{l.cargo}</p>
                    <p className="text-[12.5px] text-texto-3">
                      {l.empresa} · {l.detalhe}
                    </p>
                  </td>
                  <td className="p-3">
                    <span className={`rounded-full px-2.5 py-1 text-[12.5px] font-bold whitespace-nowrap ${COR[l.estado]}`}>{l.estado}</span>
                  </td>
                  <td className="p-3 font-mono text-[12.5px] text-texto-2">{l.quando}</td>
                  <td className="p-3 font-mono text-[12.5px] text-texto-2">{l.id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!daDemo && (
        <Link href="/demo" className="inline-flex h-12 items-center self-start rounded-xl bg-marca px-6 text-[15px] font-extrabold text-white hover:bg-marca-escura">
          Experimentar demonstração →
        </Link>
      )}
      <p className="text-[12.5px] text-texto-3">As linhas marcadas como “exemplo” são fictícias e fixas. A da demonstração aparece quando você prepara uma candidatura.</p>
    </div>
  )
}
