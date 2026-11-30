# Segurança

## Desenho

- Aplicação estática (Next.js, páginas pré-renderizadas). Sem backend, sem banco, sem chamadas a serviços externos.
- Todos os dados são fictícios e ficam no repositório (`data/`). O estado da demonstração fica só no navegador da pessoa (localStorage).
- Nenhuma variável de ambiente secreta é necessária. As opcionais (`NEXT_PUBLIC_VIDEO_URL`, `NEXT_PUBLIC_REPO_URL`) são públicas por natureza.
- Cabeçalhos básicos: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` e `Permissions-Policy` em [next.config.ts](next.config.ts).
- Nenhuma candidatura real é enviada: o portal de destino é simulado dentro da aplicação.

## Regras do repositório

- Nunca versionar `.env*` (exceto `.env.example`), chaves, tokens, cookies, dumps ou dados pessoais. O `.gitignore` cobre esses casos.
- Este repositório é independente da Tenvag em produção e não contém credenciais, endpoints internos nem configurações de infraestrutura dela.

## Reportar um problema

Abra uma issue no GitHub sem incluir dados sensíveis, ou entre em contato com o mantenedor pelo perfil do GitHub.
