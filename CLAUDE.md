# CRM Kynar

@AGENTS.md

## Objetivo

CRM comercial da **KYNAR**, empresa de inventário de estoque, inventário
patrimonial, sistema WMS e locação de coletores de dados. O sistema organiza a
prospecção e as vendas: empresas, contatos decisores, oportunidades em funil,
tarefas e, nas próximas fases, e-mail, WhatsApp, telefonia, IA e propostas.

Usuários: 3 vendedores, gerente, administrador, assistente e um único
superadmin (thiago.franca@kynar.com.br). Acesso só por convite.

## Quem pede as mudanças

O responsável pelo projeto **não é programador**. Sempre:

- Explique o que foi feito em português simples, sem jargão.
- Ao final de cada entrega, diga o que testar no navegador.
- Quando algo precisar ser feito em um painel (Supabase, Vercel, GitHub),
  dê o passo a passo clicando nos menus.
- Nunca peça para colar senhas ou a chave secreta do Supabase no chat.

## Stack

- **Next.js** (App Router, TypeScript) + **Tailwind CSS** — código em `src/`.
- **Supabase** (banco Postgres, login e armazenamento) via `@supabase/ssr`.
  - `src/lib/supabase/client.ts`: uso no navegador.
  - `src/lib/supabase/server.ts`: uso no servidor.
  - `src/proxy.ts` + `src/lib/supabase/proxy.ts`: renova a sessão a cada página
    (no Next.js 16 o antigo `middleware.ts` se chama `proxy.ts`).
  - Migrações SQL em `supabase/migrations/`, coladas manualmente no SQL Editor;
    cada arquivo precisa rodar do início ao fim sem erro.
- **Vercel**: cada merge na branch principal publica sozinho.

Variáveis de ambiente (modelo em `.env.example`):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (chave pública anon/publishable)

A chave `service_role`/`secret` só pode ser usada em código de servidor
(rotas de API, Server Actions, Edge Functions), nunca no navegador nem com
prefixo `NEXT_PUBLIC_`.

## Regras do projeto

- **Toda a interface é em português do Brasil**: textos, mensagens de erro,
  datas (dd/mm/aaaa), moeda (R$) e nomes de tabelas e colunas do banco.
- Responsivo: tudo precisa funcionar no celular.
- Cor principal: vinho Kynar `#70262E` (classes `marca-*` do Tailwind, definidas
  em `src/app/globals.css`; a principal é `marca-700`).
- RLS (Row Level Security) ativo em todas as tabelas do Supabase.
- LGPD: contatos têm base legal e origem do dado obrigatórias; opt-out é
  respeitado sempre.
- Antes de entregar, rode `npm run lint` e `npm run build` sem erros.

## Fases

1. **CRM e prospecção** (atual): acesso por convite e perfis, empresas (com
   consulta de CNPJ) e contatos, importação de planilhas, funil Kanban,
   oportunidades, tarefas, painel inicial e cadastro dos 4 serviços.
2. **E-mail Google Workspace e IA.**
3. **WhatsApp e telefonia.**
4. **Propostas automáticas.**
5. **Depois:** integração com o ERP Omie.
