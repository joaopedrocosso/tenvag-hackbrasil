/**
 * Monta as respostas do formulário a partir do perfil fictício. Nada é inventado: o que o perfil não tem
 * vira "requer intervenção". A resposta aberta é um modelo preenchido com dados do perfil (sem modelo de IA).
 */

export interface Pergunta {
  id: string
  rotulo: string
  tipo: "texto" | "opcao" | "aberta" | "moeda"
  opcoes?: string[]
  max?: number
  origem?: { campo?: string; competencia?: string; rotulo: string }
  motivoAusente?: string
}

export interface Resposta {
  perguntaId: string
  rotulo: string
  valor: string | null
  fontes: string[]
  tipo: Pergunta["tipo"]
  estado: "preenchida" | "gerada" | "requer_intervencao"
  motivo?: string
}

interface PersonaDoFormulario {
  nome: string
  email: string
  linkedin: string
  modalidadesAceitas: string[]
  idiomas: { idioma: string; nivel: string }[]
  disponibilidadeInicio: string | null
  pretensaoSalarial: number | null
  anosDeExperiencia: number
  titulo: string
  competencias: { nome: string; anos: number }[]
  experiencias: { empresa: string; descricao: string; periodo: string }[]
}

const faixaDeAnos = (anos: number) => (anos < 1 ? "Menos de 1" : anos <= 2 ? "1 a 2" : anos <= 4 ? "3 a 4" : "5 ou mais")
const capitalizar = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export function respostaAberta(p: PersonaDoFormulario, empresa: string, requisitos: string[]): { texto: string; fontes: string[] } {
  const exp = p.experiencias[0]
  const bate = requisitos.filter((r) => p.competencias.some((c) => c.nome.toLowerCase() === r.toLowerCase())).slice(0, 3)
  const texto =
    `Sou ${p.titulo.toLowerCase()} com ${p.anosDeExperiencia} anos de experiência e trabalho hoje com ${bate.join(", ")}. ` +
    `Na ${exp.empresa}, ${exp.descricao.charAt(0).toLowerCase()}${exp.descricao.slice(1)} ` +
    `Quero levar essa experiência para a ${empresa}, num produto que melhora o dia a dia das pessoas.`
  return { texto, fontes: [`Experiência na ${exp.empresa} (${exp.periodo})`, `Competências: ${bate.join(", ")}`, "Perfil · Resumo"] }
}

export function montarRespostas(perguntas: Pergunta[], p: PersonaDoFormulario, empresa: string, requisitos: string[]): Resposta[] {
  return perguntas.map((q): Resposta => {
    const fonte = q.origem?.rotulo ? [q.origem.rotulo] : []
    const base = { perguntaId: q.id, rotulo: q.rotulo, tipo: q.tipo, fontes: fonte }
    if (q.tipo === "aberta") {
      const r = respostaAberta(p, empresa, requisitos)
      return { ...base, valor: r.texto, fontes: r.fontes, estado: "gerada" }
    }
    if (q.origem?.competencia) {
      const c = p.competencias.find((x) => x.nome === q.origem?.competencia)
      return c ? { ...base, valor: faixaDeAnos(c.anos), estado: "preenchida" } : { ...base, valor: null, estado: "requer_intervencao", motivo: "Competência fora do perfil." }
    }
    const campo = q.origem?.campo
    let valor: string | null = null
    if (campo === "nome") valor = p.nome.replace(/\s*\(.*\)$/, "")
    else if (campo === "email") valor = p.email
    else if (campo === "linkedin") valor = p.linkedin
    else if (campo === "modalidadesAceitas") valor = p.modalidadesAceitas.includes("remoto") ? "Sim" : "Não"
    else if (campo === "idiomas") {
      const ingles = p.idiomas.find((i) => i.idioma === "Inglês")
      valor = ingles ? capitalizar(ingles.nivel) : null
    } else if (campo === "disponibilidadeInicio") valor = p.disponibilidadeInicio
    else if (campo === "pretensaoSalarial") valor = p.pretensaoSalarial != null ? String(p.pretensaoSalarial) : null
    return valor
      ? { ...base, valor, estado: "preenchida" }
      : { ...base, valor: null, estado: "requer_intervencao", motivo: q.motivoAusente ?? "O perfil não tem essa informação." }
  })
}

export function pendentes(rs: Resposta[]): Resposta[] {
  return rs.filter((r) => r.estado === "requer_intervencao" && !r.valor)
}

/** Identificador legível da execução. */
export function novoIdDeExecucao(): string {
  const u = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(16).slice(2)
  return `TVG-DEMO-${u.replace(/-/g, "").slice(0, 8).toUpperCase()}`
}

export function dataHoraBrasilia(d: Date): string {
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "medium" }).format(d)
}
