# Redscale Web

Aplicação web do MVP Redscale.

## Stack usada nesta V1

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- React Flow
- sessão local com cookie assinado
- persistência local em `data/redscale-store.json`

## Comandos

```bash
npm run db:seed
npm run lint
npm run build
npm run dev
```

## Rotas principais

- `/`
- `/login`
- `/pricing`
- `/app`
- `/app/views`
- `/app/views/new`
- `/app/views/:viewId`
- `/app/settings`
- `/app/notifications`
- `/app/billing`

## Observações

- o runtime local usa store JSON para garantir execução imediata no ambiente atual
- a trilha arquitetural do blueprint continua preparada para evolução posterior a Postgres/Prisma
