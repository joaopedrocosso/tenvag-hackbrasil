# Escopo da versão pocket

Objetivo: uma pessoa sem contexto entende a proposta da Tenvag em até dois minutos, sem cadastro.

## Reaproveitado da Tenvag

- Identidade visual: cores (#0E1712, #14472F, #A7D8B4, #F7F5EF, âmbar #FBF2E0), tipografia (Instrument Serif, Plus Jakarta Sans, JetBrains Mono) e o logotipo.
- Padrões de interface: selo de aderência (anel, percentual, faixa alta/média/baixa com cortes 75/50), cartão de vaga, bloco "Precisa de você" em âmbar para intervenção, central de candidaturas com estados verificáveis.
- Princípios de produto: não inventar dados, mostrar a origem de cada resposta, revisão antes de enviar, execução rastreável.

## Simplificado

- Cálculo de aderência reescrito do zero em [lib/aderencia.ts](lib/aderencia.ts): obrigatório vale 2, desejável 1, parcial metade, com ajustes de nível e modalidade. Exibido na tela.
- Resposta aberta gerada por modelo de texto preenchido com dados do perfil, sem IA ([lib/candidatura.ts](lib/candidatura.ts)).
- Navegação mínima: Início, Demonstração, Candidaturas, Sobre o projeto, GitHub.

## Substituído por dados controlados

- Perfil: [data/persona.json](data/persona.json), persona fictícia.
- Vagas: [data/vagas.json](data/vagas.json), três vagas fictícias.
- Formulário do portal: [data/formulario.json](data/formulario.json), portal simulado dentro da aplicação.
- Execução e confirmação: simuladas, com identificador e registro reais da sessão.

## Excluído (não faz parte deste repositório)

- Coleta de vagas, filas, workers, banco de dados e espelho de catálogo.
- Login, contas, pagamentos, créditos e limites de envio.
- Integrações com portais de emprego, sessões e extensão do navegador.
- Chaves de API, variáveis de produção, endpoints internos e configurações de infraestrutura.
- Currículos, dados pessoais e qualquer dado de usuário real.
