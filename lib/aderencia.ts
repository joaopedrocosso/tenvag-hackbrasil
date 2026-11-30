/**
 * Cálculo de aderência da demonstração (dados fictícios). Simples e explicável de propósito:
 * cada requisito vira atendido, parcial ou não atendido; obrigatório pesa 2, desejável 1; parcial vale metade.
 * Fatores de nível e modalidade ajustam a nota final.
 */

export type Situacao = "atendido" | "parcial" | "nao_atendido"

export interface Competencia {
  nome: string
  anos: number
  fonte: string
  parcial?: boolean
}

export interface Experiencia {
  id: string
  cargo: string
  empresa: string
  periodo: string
}

export interface Projeto {
  id: string
  nome: string
}

export interface Persona {
  nivel: string
  modalidadesAceitas: string[]
  modalidadePreferida: string
  competencias: Competencia[]
  experiencias: Experiencia[]
  projetos: Projeto[]
}

export interface Requisito {
  nome: string
  obrigatorio: boolean
}

export interface Vaga {
  id: string
  nivel: string
  modalidade: string
  requisitos: Requisito[]
}

export interface RequisitoAvaliado extends Requisito {
  situacao: Situacao
  evidencia: string | null
}

export interface Fator {
  nome: string
  efeito: number
  explicacao: string
}

export interface Aderencia {
  percentual: number
  faixa: "alta" | "média" | "baixa"
  base: number
  requisitos: RequisitoAvaliado[]
  fatores: Fator[]
  justificativa: string
}

export const PESO_OBRIGATORIO = 2
export const PESO_DESEJAVEL = 1
export const FAIXAS = { alta: 75, media: 50 } as const

const NIVEIS = ["júnior", "pleno", "sênior"]

const normalizar = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim()

/** De onde vem a competência: experiência ou projeto, com período quando houver. */
export function origemDaCompetencia(c: Competencia, p: Persona): string {
  const exp = p.experiencias.find((e) => e.id === c.fonte)
  if (exp) return `Experiência na ${exp.empresa} (${exp.periodo})`
  const proj = p.projetos.find((x) => x.id === c.fonte)
  if (proj) return `Projeto: ${proj.nome}`
  return "Perfil"
}

export function avaliarRequisito(r: Requisito, p: Persona): RequisitoAvaliado {
  const c = p.competencias.find((x) => normalizar(x.nome) === normalizar(r.nome))
  if (!c) return { ...r, situacao: "nao_atendido", evidencia: null }
  const situacao: Situacao = c.parcial || c.anos < 1 ? "parcial" : "atendido"
  return { ...r, situacao, evidencia: origemDaCompetencia(c, p) }
}

export function faixaDe(percentual: number): Aderencia["faixa"] {
  if (percentual >= FAIXAS.alta) return "alta"
  if (percentual >= FAIXAS.media) return "média"
  return "baixa"
}

export function calcularAderencia(v: Vaga, p: Persona): Aderencia {
  const requisitos = v.requisitos.map((r) => avaliarRequisito(r, p))
  let total = 0
  let obtido = 0
  for (const r of requisitos) {
    const peso = r.obrigatorio ? PESO_OBRIGATORIO : PESO_DESEJAVEL
    total += peso
    if (r.situacao === "atendido") obtido += peso
    else if (r.situacao === "parcial") obtido += peso / 2
  }
  const base = total ? (obtido / total) * 100 : 0

  const fatores: Fator[] = []
  const dif = NIVEIS.indexOf(v.nivel) - NIVEIS.indexOf(p.nivel)
  if (dif === 0) fatores.push({ nome: "Nível", efeito: 0, explicacao: `Vaga ${v.nivel}, perfil ${p.nivel}: bate.` })
  else if (dif > 0) fatores.push({ nome: "Nível", efeito: -10 * dif, explicacao: `Vaga ${v.nivel}, acima do perfil ${p.nivel}.` })
  else fatores.push({ nome: "Nível", efeito: -5, explicacao: `Vaga ${v.nivel}, abaixo do perfil ${p.nivel}.` })

  if (v.modalidade === p.modalidadePreferida) fatores.push({ nome: "Modalidade", efeito: 0, explicacao: `${v.modalidade}: a preferência do perfil.` })
  else if (p.modalidadesAceitas.includes(v.modalidade)) fatores.push({ nome: "Modalidade", efeito: -5, explicacao: `${v.modalidade}: aceito, mas não é a preferência.` })
  else fatores.push({ nome: "Modalidade", efeito: -15, explicacao: `${v.modalidade}: fora do que o perfil aceita.` })

  const percentual = Math.max(0, Math.min(100, Math.round(base + fatores.reduce((s, f) => s + f.efeito, 0))))
  return { percentual, faixa: faixaDe(percentual), base: Math.round(base), requisitos, fatores, justificativa: justificar(requisitos, fatores, percentual) }
}

function justificar(rs: RequisitoAvaliado[], fs: Fator[], pct: number): string {
  const obrig = rs.filter((r) => r.obrigatorio)
  const ok = obrig.filter((r) => r.situacao === "atendido").length
  const contra = fs.filter((f) => f.efeito < 0).map((f) => f.nome.toLowerCase())
  const partes = [`Atende ${ok} de ${obrig.length} requisitos obrigatórios`]
  if (contra.length) partes.push(`com ressalva em ${contra.join(" e ")}`)
  return `${partes.join(", ")}. Aderência ${faixaDe(pct)} (${pct}%).`
}

/** Ordena do mais aderente para o menos. */
export function priorizar<T extends Vaga>(vagas: T[], p: Persona): (T & { aderencia: Aderencia })[] {
  return vagas.map((v) => ({ ...v, aderencia: calcularAderencia(v, p) })).sort((a, b) => b.aderencia.percentual - a.aderencia.percentual)
}
