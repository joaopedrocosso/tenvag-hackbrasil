"use client"

import * as React from "react"

export type EstadoDaCandidatura = "Em preparação" | "Requer intervenção" | "Enviada com confirmação" | "Falhou" | "Não priorizada"

export interface Execucao {
  id: string
  quando: string
  estado: EstadoDaCandidatura
  respostas: { rotulo: string; valor: string; fontes: string[] }[]
  intervencoes: { rotulo: string; valor: string }[]
  protocolo: string
}

export interface EstadoDemo {
  etapa: 1 | 2 | 3 | 4
  vagaId: string | null
  pretensao: string
  editadas: Record<string, string>
  execucao: Execucao | null
}

const INICIAL: EstadoDemo = { etapa: 1, vagaId: null, pretensao: "", editadas: {}, execucao: null }
const CHAVE = "tenvag-hackbrasil:demo:v1"

interface Contexto {
  estado: EstadoDemo
  atualizar: (p: Partial<EstadoDemo>) => void
  reiniciar: () => void
  pronto: boolean
}

const Ctx = React.createContext<Contexto | null>(null)

export function ProvedorDaDemo({ children }: { children: React.ReactNode }) {
  const [estado, setEstado] = React.useState<EstadoDemo>(INICIAL)
  const [pronto, setPronto] = React.useState(false)

  React.useEffect(() => {
    try {
      const salvo = window.localStorage.getItem(CHAVE)
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restaura o estado salvo uma vez, ao montar
      if (salvo) setEstado({ ...INICIAL, ...(JSON.parse(salvo) as Partial<EstadoDemo>) })
    } catch {
      /* armazenamento indisponível: a demo segue sem salvar */
    }
    setPronto(true)
  }, [])

  React.useEffect(() => {
    if (!pronto) return
    try {
      window.localStorage.setItem(CHAVE, JSON.stringify(estado))
    } catch {
      /* sem armazenamento */
    }
  }, [estado, pronto])

  const atualizar = React.useCallback((p: Partial<EstadoDemo>) => setEstado((e) => ({ ...e, ...p })), [])
  const reiniciar = React.useCallback(() => setEstado(INICIAL), [])

  return <Ctx.Provider value={{ estado, atualizar, reiniciar, pronto }}>{children}</Ctx.Provider>
}

export function useDemo(): Contexto {
  const c = React.useContext(Ctx)
  if (!c) throw new Error("useDemo fora do ProvedorDaDemo")
  return c
}
