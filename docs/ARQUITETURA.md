# Arquitetura

```
app/                 páginas (App Router)
  page.tsx           Início
  demo/page.tsx      Demonstração em 4 passos
  candidaturas/      Central de candidaturas
  sobre/             Sobre o projeto
components/
  estado-demo.tsx    Contexto React + localStorage (estado da demonstração)
  demo/passo-*.tsx   Perfil, Vagas, Candidatura e Resultado
  selo.tsx           Selo de aderência
data/                persona, vagas e formulário fictícios (JSON)
lib/
  aderencia.ts       cálculo de aderência (puro, testado)
  candidatura.ts     montagem das respostas, intervenções e identificador (puro, testado)
  dados.ts           acesso aos dados e textos fixos
test/                testes com node:test
```

- Tudo roda no navegador. As páginas são estáticas; o estado (passo atual, vaga escolhida, intervenção e execução) fica em `localStorage` com `try/catch`, e a demonstração funciona mesmo sem armazenamento.
- O cálculo de aderência e a montagem da candidatura são funções puras, sem rede, cobertas por testes.
- A "execução" é uma animação em etapas sobre um portal simulado renderizado na própria página. Ao final, gera identificador (`TVG-DEMO-XXXXXXXX`), data e horário de Brasília, protocolo simulado e um registro JSON para download.
