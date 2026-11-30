import personaJson from "@/data/persona.json"
import vagasJson from "@/data/vagas.json"
import formularioJson from "@/data/formulario.json"
import type { Persona, Vaga } from "@/lib/aderencia"
import type { Pergunta } from "@/lib/candidatura"

/** Dados fictícios e controlados da demonstração. Nada vem de banco ou serviço externo. */
export const persona = personaJson as typeof personaJson & Persona
export type PersonaDemo = typeof persona

export type VagaDemo = Vaga & {
  titulo: string
  empresa: string
  local: string
  salario: string
  fonte: string
  publicada: string
  candidaturaAutomatica: boolean
  resumo: string
}
export const vagas = vagasJson as VagaDemo[]

export const formulario = formularioJson as { vagaId: string; portal: string; perguntas: Pergunta[] }

export const REPO_URL = process.env.NEXT_PUBLIC_REPO_URL || "https://github.com/joaopedrocosso/tenvag-hackbrasil"
export const VIDEO_URL = process.env.NEXT_PUBLIC_VIDEO_URL || ""
export const AVISO_CALCULO = "Cálculo de demonstração com dados fictícios"
export const AVISO_FINAL = "Demonstração executada em ambiente controlado. Nenhuma candidatura real foi enviada."
