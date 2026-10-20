# Agente de IA de Pessoas (front-end)

Front-end da página de demonstração do agente de IA de RH do Grupo Flamboyant, feito com React 19, Vite e TypeScript.

A API fica em outro repositório e roda separada em `http://127.0.0.1:3333`. Aqui ela é consumida pelo proxy do Vite na rota `/api`.

## Requisitos

- Node 20 ou superior
- API do agente rodando na porta 3333 (no repositório da API: `npm run dev`)

## Como rodar

```bash
npm install
cp .env.example .env   # opcional, os valores padrão já funcionam
npm run dev
```

Acesse http://localhost:5173.

## Scripts

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: checagem de tipos e build de produção
- `npm run lint`: ESLint
