# CRM Kynar

CRM comercial da Kynar (inventário de estoque, inventário patrimonial, sistema
WMS e locação de coletores de dados).

Feito com Next.js, Supabase e Vercel. Detalhes do projeto, regras e fases estão
em [CLAUDE.md](CLAUDE.md).

## Rodar no computador (opcional)

1. Instale o Node.js 20 ou mais novo.
2. Copie `.env.example` para `.env.local` e preencha com os dados do Supabase.
3. Rode `npm install` e depois `npm run dev`.
4. Abra http://localhost:3000.

## Publicação

A Vercel publica automaticamente cada merge na branch principal. As variáveis
de `.env.example` precisam estar cadastradas em **Settings → Environment
Variables** do projeto na Vercel.
