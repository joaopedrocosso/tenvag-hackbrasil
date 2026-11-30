# Tenvag · versão pocket para o Hack Brasil

> **Encontre as vagas certas. Automatize o trabalho repetitivo da candidatura.**

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6) ![Dados](https://img.shields.io/badge/dados-fict%C3%ADcios-14472F) ![Deploy](https://img.shields.io/badge/deploy-Vercel-black)

A Tenvag entende o perfil do candidato, reúne oportunidades aderentes e prepara candidaturas personalizadas, mantendo o usuário no controle das informações e decisões importantes.

**Demo:** `https://<seu-projeto>.vercel.app` · sem cadastro · 2 minutos

---

## O problema

No Brasil, quem procura emprego passa horas por semana repetindo o mesmo trabalho: copiar os mesmos dados em dezenas de portais, responder às mesmas perguntas e adivinhar quais vagas valem o esforço. O tempo vai para formulários, não para as vagas certas, e quase nunca dá para saber o que aconteceu depois do clique em "enviar".

## A solução

A Tenvag faz o trabalho repetitivo e deixa as decisões com a pessoa:

| Etapa | O que acontece |
|---|---|
| **1. Perfil compreendido** | As competências são extraídas com a origem de cada uma (experiência ou projeto). |
| **2. Vaga priorizada** | As vagas são ordenadas por aderência, com requisitos atendidos, parciais e não atendidos e a justificativa da nota. |
| **3. Candidatura preparada** | O formulário é preenchido com dados do perfil e uma resposta personalizada. O que falta **não é inventado**: vira um pedido de intervenção. |
| **4. Resultado rastreado** | Estado, data e horário, identificador da execução e evidência de cada candidatura. |

## Experimente em 2 minutos

1. Abra a demo e clique em **Experimentar demonstração**.
2. **Perfil:** veja as competências da persona fictícia e de onde cada uma veio.
3. **Vagas:** três vagas, alta, média e baixa aderência. Abra a recomendada e veja o porquê da nota.
4. **Candidatura:** respostas preenchidas com origem. A pretensão salarial aparece em âmbar, **requer intervenção**. Preencha, revise e execute.
5. **Resultado:** estado final, identificador e registro para download.
6. **Candidaturas:** a central mostra apenas estados verificáveis.

Roteiro cronometrado para apresentação: [docs/DEMONSTRACAO.md](docs/DEMONSTRACAO.md).

## Telas

| Início | Vagas priorizadas |
|---|---|
| ![Início](docs/img/inicio.png) | ![Vagas](docs/img/vagas.png) |
| **Intervenção na candidatura** | **Resultado rastreado** |
| ![Candidatura](docs/img/candidatura.png) | ![Resultado](docs/img/resultado.png) |

<sub>Imagens a adicionar em `docs/img/`.</sub>

## Como funciona

```mermaid
flowchart LR
  P[data/persona.json] --> A[lib/aderencia.ts<br/>cálculo de aderência]
  V[data/vagas.json] --> A
  A --> T2[Passo 2 · Vagas priorizadas]
  F[data/formulario.json] --> C[lib/candidatura.ts<br/>respostas e intervenções]
  P --> C
  C --> T3[Passo 3 · Candidatura]
  T3 --> X[Portal simulado<br/>dentro da aplicação]
  X --> T4[Passo 4 · Resultado + registro JSON]
  T4 --> L[(localStorage<br/>do navegador)]
  L --> CC[Central de candidaturas]
```

Tudo roda no navegador, a partir de páginas estáticas. As regras de aderência e de montagem da candidatura são funções puras e testadas. Detalhes em [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

**Regra de aderência (exibida na tela):** requisito obrigatório vale 2, desejável vale 1, atendimento parcial vale metade; ajustes de nível e de modalidade; faixas alta ≥ 75, média ≥ 50.

## O que é real e o que é simulado

| Real nesta versão | Simulado nesta versão |
|---|---|
| Cálculo de aderência e justificativa | Persona, empresas e vagas (fictícias) |
| Montagem das respostas com origem de cada dado | Portal de destino (renderizado dentro da app) |
| Detecção de informação ausente e intervenção | Envio e protocolo de confirmação |
| Identificador, data/hora e registro JSON da execução | Exemplos fixos na central de candidaturas |
| Estados verificáveis da central | Leitura de currículo e coleta de vagas (fora do escopo) |

Nenhuma candidatura real é enviada e nenhum site externo é acessado. O que foi reaproveitado, simplificado e excluído do produto completo está em [HACKATHON_SCOPE.md](HACKATHON_SCOPE.md).

## Tecnologias

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · `node:test` · Vercel

## Rodar localmente

Requisitos: Node 22+ e pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm test       # testes de aderência e candidatura
pnpm lint       # tipos + eslint
pnpm build      # build de produção
```

Nenhuma variável de ambiente é obrigatória. Opcionais em [.env.example](.env.example).

## Deploy no Vercel

Importe o repositório como projeto novo no Vercel (Next.js detectado, `pnpm install`, `pnpm build`). Passo a passo e checklist de validação: [docs/DEPLOY_VERCEL.md](docs/DEPLOY_VERCEL.md).

## Segurança e privacidade

- Somente dados fictícios; nenhum currículo, contato ou dado pessoal real.
- Sem backend, sem banco, sem chaves de API, sem login.
- O estado da demonstração fica apenas no navegador e pode ser reiniciado.
- Nenhuma candidatura real é enviada.

Mais em [SECURITY.md](SECURITY.md).

## Roadmap (produto completo)

- Leitura do currículo e perfil editável pela pessoa.
- Catálogo amplo de vagas de fontes permitidas, para todas as profissões.
- Currículo e carta adaptados a cada vaga.
- Preenchimento assistido em portais, com a pessoa aprovando o envio.
- Acompanhamento das candidaturas e visão de mercado.

## Equipe

- _Nome · papel · GitHub_ (a preencher)

## Licença

Ainda não definida pelo autor. Até lá, todos os direitos reservados.
