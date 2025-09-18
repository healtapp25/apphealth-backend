# APPHEALTH Backend

API backend em Node.js (Express) conectando ao Postgres do Supabase via `pg`.

## Requisitos
- Node 18+
- Banco: Supabase Postgres (usar `DATABASE_URL`)

## Configuração
1. Copie `.env.example` para `.env` e preencha:
   ```env
   DATABASE_URL=postgresql://postgres:senha@host:5432/postgres
   PORT=8080
   ```

2. Instale dependências e rode local:
   ```bash
   npm install
   npm run dev
   ```

3. Rotas:
   - `GET /` → status
   - `GET /api/health` → teste de conexão com DB
   - `GET /api/users?limit=50` → lista usuários (ajuste sua tabela se necessário)
   - `POST /api/users` body `{ email, name, avatar_url }`

## Deploy no Render
Opção 1: Pelo `render.yaml` neste diretório.
- Render Dashboard → New → Blueprint → selecione este repositório.
- Configure env var `DATABASE_URL` (não commitar valor real).

Opção 2: Manual (Web Service)
- Runtime: Node
- Build: `npm install`
- Start: `npm start`
- Env Vars: `DATABASE_URL` e `NODE_ENV=production`

## Observações
- Não exponha `DATABASE_URL` ou Service Role key no frontend.
- Habilitamos SSL no `src/db.js` para compatibilidade com Supabase.
- Ajuste/expanda rotas em `src/routes/*.js` conforme seu schema SQL.
