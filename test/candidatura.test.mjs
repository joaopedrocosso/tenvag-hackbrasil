import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { montarRespostas, pendentes, novoIdDeExecucao } from "../lib/candidatura.ts"

const ler = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8"))
const persona = ler("persona.json")
const form = ler("formulario.json")
const vaga = ler("vagas.json").find((v) => v.id === form.vagaId)
const rs = montarRespostas(form.perguntas, persona, vaga.empresa, vaga.requisitos.map((r) => r.nome))

test("o que o perfil não tem vira intervenção, nunca um valor inventado", () => {
  const p = pendentes(rs)
  assert.equal(p.length, 1)
  assert.equal(p[0].perguntaId, "pretensao")
  assert.equal(p[0].valor, null)
})

test("respostas objetivas vêm do perfil, com a fonte", () => {
  const react = rs.find((r) => r.perguntaId === "anos-react")
  assert.equal(react.valor, "3 a 4")
  assert.match(react.fontes[0], /Órbita/)
  assert.equal(rs.find((r) => r.perguntaId === "remoto").valor, "Sim")
})

test("a resposta aberta cita a empresa e as competências do perfil", () => {
  const a = rs.find((r) => r.perguntaId === "motivacao")
  assert.equal(a.estado, "gerada")
  assert.match(a.valor, /Nimbus Saúde/)
  assert.match(a.valor, /React/)
  assert.ok(a.fontes.length >= 2)
})

test("o id da execução tem o formato TVG-DEMO-XXXXXXXX", () => {
  assert.match(novoIdDeExecucao(), /^TVG-DEMO-[0-9A-F]{8}$/)
})
