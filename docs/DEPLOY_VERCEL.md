# Deploy no Vercel (projeto novo e independente)

Este projeto não tem relação com a Tenvag em produção. Não use o domínio dela nem nenhuma variável de lá.

## 1. Publicar o repositório

```bash
git push -u origin main
```

## 2. Criar o projeto no Vercel

1. Acesse vercel.com e entre na sua conta.
2. **Add New… → Project**.
3. Em **Import Git Repository**, conecte o GitHub (se ainda não estiver) e escolha `joaopedrocosso/tenvag-hackbrasil`.
4. Configuração:
   - **Framework Preset:** Next.js (detectado sozinho)
   - **Root Directory:** `./`
   - **Build Command:** `pnpm build` (padrão)
   - **Install Command:** `pnpm install` (padrão)
   - **Output Directory:** padrão
5. **Environment Variables** (todas opcionais):

| Nome | Exemplo | Para quê |
|---|---|---|
| `NEXT_PUBLIC_VIDEO_URL` | `https://youtu.be/...` | Botão "Assistir ao vídeo". Sem ela, aparece "em breve". |
| `NEXT_PUBLIC_REPO_URL` | `https://github.com/joaopedrocosso/tenvag-hackbrasil` | Botões "Ver o código" e "GitHub". Já tem esse padrão. |

6. **Deploy**. O Vercel gera uma URL `https://<nome>.vercel.app`. Não adicione domínio próprio da Tenvag.

Variáveis `NEXT_PUBLIC_*` entram no build: depois de alterá-las, faça **Redeploy**.

## 3. Validar em janela anônima

Abra a URL numa janela anônima (sem cache, sem localStorage) e confira:

- [ ] A faixa "Dados fictícios · ambiente de demonstração" aparece no topo.
- [ ] Início mostra o título, a descrição e os 3 botões.
- [ ] **Experimentar demonstração** abre o passo 1 sem pedir cadastro.
- [ ] Passo 2: a vaga recomendada aparece primeiro com selo "alta" e os três grupos de requisitos.
- [ ] Passo 3: a pretensão salarial aparece em âmbar e o botão pede a resposta antes de revisar.
- [ ] Executar mostra as 4 etapas e chega ao resultado.
- [ ] Resultado mostra estado, data/hora, identificador, protocolo e o aviso de ambiente controlado; o JSON baixa.
- [ ] Candidaturas mostra a execução e os exemplos.
- [ ] Reiniciar demonstração volta ao passo 1.
- [ ] Repita no celular (largura de 360 px): nada corta e não há rolagem horizontal.
