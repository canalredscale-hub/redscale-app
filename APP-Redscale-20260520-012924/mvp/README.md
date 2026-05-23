# Redscale MVP

MVP executável do Redscale gerado a partir do blueprint em `D:\Projetos\PIF-Redscale-20260520-012924`.

## O que este pacote entrega

- app web em `MVP/web`
- shell multi-tenant com troca de workspace
- login local por e-mail e senha
- lista, criação e edição de visualizações
- canvas React Flow com cards, conexões, resize, minimap e painel lateral
- save/reopen com persistência local em `MVP/web/data/redscale-store.json`
- template genérico inicial com 5 cards e 5 conexões
- área de billing e recuperação de senha em modo stub

## Pré-requisitos

- Node.js 24+
- `npm.cmd` no Windows ou `npm` no macOS/Linux

## Start local

### Windows

Execute por duplo clique:

- `RUN-MVP.cmd`

Ou via terminal:

```powershell
Set-Location .\MVP\web
npm.cmd install
npm.cmd run setup:mvp
npm.cmd run dev
```

### macOS/Linux

```bash
chmod +x ./RUN-MVP.command
./RUN-MVP.command
```

## URL e acesso

- URL: `http://127.0.0.1:3000`
- E-mail demo: `demo@redscale.company`
- Senha demo: `redscale123`

## Verificação raiz

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\VERIFY-MVP.ps1
```

O script:

- confere a estrutura mínima do pacote
- reseeda o store local
- executa `lint` e `build`
- sobe o app temporariamente
- valida `GET /api/health`

## Checklist curta

- abrir `/login`
- autenticar com o usuário demo
- abrir uma visualização existente
- mover ou editar ao menos 1 card
- confirmar save automático
- fechar e reabrir a mesma view
- trocar de workspace em `/app`

## Limitações conhecidas

- auth final ainda não está ligado a provedor externo
- billing permanece stubado
- persistência local usa JSON versionado para validação local
- Prisma/Postgres ficaram preservados como trilha arquitetural, mas não foram ativados no runtime local por falha da engine neste ambiente
- sem colaboração em tempo real

## Estrutura

- `MVP/web`: protótipo executável
- `MVP/automation`: placeholder para a camada futura de automações
- `.devmvp`: artefatos do framework com contexto, decisões e QA
