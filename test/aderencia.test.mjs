import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { avaliarRequisito, calcularAderencia, faixaDe, priorizar } from "../lib/aderencia.ts"

const ler = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8"))
const persona = ler("persona.json")
const vagas = ler("vagas.json")

test("requisito que o perfil tem vira atendido, com a origem", () => {
  const r = avaliarRequisito({ nome: "React", obrigatorio: true }, persona)
  assert.equal(r.situacao, "atendido")
  assert.match(r.evidencia, /Órbita Pagamentos/)
})

test("competência marcada como parcial vira parcial", () => {
  assert.equal(avaliarRequisito({ nome: "Docker", obrigatorio: false }, persona).situacao, "parcial")
})

test("requisito ausente vira não atendido, sem evidência", () => {
  const r = avaliarRequisito({ nome: "Spark", obrigatorio: true }, persona)
  assert.equal(r.situacao, "nao_atendido")
  assert.equal(r.evidencia, null)
})

test("as três vagas caem em alta, média e baixa", () => {
  const [a, b, c] = priorizar(vagas, persona)
  assert.equal(a.id, "vaga-nimbus")
  assert.equal(a.aderencia.faixa, "alta")
  assert.equal(b.aderencia.faixa, "média")
  assert.equal(c.aderencia.faixa, "baixa")
})

test("a nota fica entre 0 e 100 e as faixas seguem 75/50", () => {
  for (const v of vagas) {
    const p = calcularAderencia(v, persona).percentual
    assert.ok(p >= 0 && p <= 100)
  }
  assert.equal(faixaDe(75), "alta")
  assert.equal(faixaDe(74), "média")
  assert.equal(faixaDe(49), "baixa")
})
