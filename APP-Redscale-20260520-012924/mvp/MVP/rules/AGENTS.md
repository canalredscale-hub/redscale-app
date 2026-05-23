# Redscale Agent Rules

This file is a fixed technical instruction file for agents. Keep it in EN-US.

## Language Rules

- Agent-facing technical instruction files must be written in EN-US.
- Human-facing operational, business, context, decision, and handoff files must be written in PT-BR.
- Preserve the product vocabulary used by Redscale: workspace, visualization, cards, connections, template, save/reopen, billing, notifications.
- In user-facing copy, prefer "cards" and "connections" over low-level graph terms such as "nodes" and "edges".

## Workspace Rules

- The package root is `D:\Projetos\Redscale-app\APP-Redscale-20260520-012924\mvp`.
- The active web app root is `D:\Projetos\Redscale-app\APP-Redscale-20260520-012924\mvp\MVP\web`.
- The business and product source of truth for scope is `D:\Projetos\Redscale-app\PIF-Redscale-20260520-012924`.
- Framework handoff artifacts for this package live under `D:\Projetos\Redscale-app\APP-Redscale-20260520-012924\mvp\.devmvp`.
- The rules directory for this package is `D:\Projetos\Redscale-app\APP-Redscale-20260520-012924\mvp\MVP\rules`.
- Do not reuse paths, commands, or assumptions from unrelated packages such as DataOS, Airflow, Graphify, Iceberg, or Power BI.

## Current Product Scope

- Redscale MVP is a web SaaS prototype for building visual flows in a whiteboard-style canvas.
- Core MVP flows are: local login, workspace switch, list visualizations, create new visualization, edit cards, connect cards, save automatically, and reopen later.
- The MVP intentionally excludes real-time collaboration, external workflow automation, public API, webhooks, SSO, and advanced permissions.
- The product must be positioned as an intelligent whiteboard, not as a CRM.
- There is no AI runtime inside the product MVP.

## Current Stack

- Frontend framework: Next.js 16 with App Router.
- UI runtime: React 19, TypeScript, Tailwind CSS 4, React Flow.
- Session/auth for local validation: signed cookie in `lib/auth.ts`.
- Persistence for local validation: JSON file at `MVP\web\data\redscale-store.json`.
- Health endpoint: `GET /api/health`.
- Prisma schema and relational models remain in the package as an evolution path, but the local runtime currently uses the JSON store.
- Billing, forgot-password, reset-password, settings, and notifications exist as product surfaces; billing and password recovery are still stubbed.

## Data And Isolation Rules

- Persist each visualization with title, summary, theme, status, nodes, edges, viewport, owner, and workspace.
- Keep logical isolation by workspace in every read/write path.
- Do not introduce cross-workspace data leakage in list, open, save, or dashboard flows.
- Do not rename or repurpose "visualization", "workspace", "card", or "connection" without an explicit product reason.
- If a future migration replaces the JSON store, preserve the current data contract or document the break clearly.

## Validation Commands

Run from the package root:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\VERIFY-MVP.ps1
```

Run from `MVP\web` when targeted validation is enough:

```powershell
npm.cmd run db:seed
npm.cmd run lint
npm.cmd run build
```

## What Not To Do

- Do not claim that billing is live when the package still uses stubbed plan data.
- Do not claim that password recovery is wired to a real provider when the package only exposes placeholder routes.
- Do not remove the JSON store path unless the replacement runtime is actually implemented and validated.
- Do not edit generated `.next` output as if it were source code.
- Do not commit `.env` or any real secret material.
- Do not describe the MVP as realtime, multiplayer, CRM-first, or AI-driven.
