# Contexto do Projeto Redscale

Este arquivo resume o contexto humano do projeto em PT-BR.

## Objetivo

Construir o MVP executavel do Redscale como um whiteboard inteligente para criacao, conexao, salvamento e reabertura de fluxos visuais uteis. O foco desta fase e provar valor de uso real no canvas sem expandir cedo demais para CRM, colaboracao realtime ou automacoes pesadas.

## Estado Atual

- Pacote principal em `D:\Projetos\Redscale-app\APP-Redscale-20260520-012924\mvp`.
- App web ativa em `D:\Projetos\Redscale-app\APP-Redscale-20260520-012924\mvp\MVP\web`.
- Blueprint e contexto de negocio em `D:\Projetos\Redscale-app\PIF-Redscale-20260520-012924`.
- O runtime local ja entrega login demo, shell multi-tenant, listagem de visualizacoes, criacao de views, editor visual, save/reopen, notificacoes, settings e area de billing stubada.
- A persistencia local atual usa `MVP\web\data\redscale-store.json`.
- O login local usa cookie assinado e usuario demo para validacao imediata.
- Prisma e modelos relacionais foram preservados como trilha arquitetural, mas o runtime local desta entrega nao depende deles.

## Objetivo de Negocio

- Posicionar o Redscale como whiteboard inteligente para fluxos visuais dinamicos.
- Reduzir a fragmentacao atual entre planilhas, quadros genericos, documentos, notas e fluxogramas estaticos.
- Validar ativacao e retencao pela criacao de visualizacoes uteis que possam ser reaproveitadas.
- Medir sucesso inicial pelo numero de visualizacoes uteis salvas por usuarios ativos, com referencia de fluxos que tenham pelo menos 5 cards e 4 conexoes.

## Usuarios e Aprovadores

- Usuarios principais: freelancers, consultores, analistas, criadores, gestores de projeto, designers de processo, empreendedores solo e pequenos times.
- Sponsor assumido no material de origem: lideranca de produto da Redscale.Company.
- Aprovadores sugeridos: produto, engenharia, design/produto e comercial-financeiro.
- Owner operacional inicial sugerido: lideranca conjunta de produto e engenharia ate nomeacao formal.

## Stack Atual

- Next.js 16 com App Router.
- React 19 e TypeScript.
- Tailwind CSS 4.
- React Flow para o canvas visual.
- Sessao local com cookie assinado.
- Persistencia local em JSON para validacao rapida do MVP.
- Prisma schema com `sqlite` preservado como pista de evolucao, nao como runtime ativo desta entrega.

## Superficies Principais

- `/`
- `/login`
- `/forgot-password`
- `/reset-password`
- `/pricing`
- `/app`
- `/app/views`
- `/app/views/new`
- `/app/views/:viewId`
- `/app/settings`
- `/app/notifications`
- `/app/billing`
- `GET /api/health`

## Modulos Principais

- `app/login` e `lib/auth.ts`: autenticacao local e sessao.
- `app/app` e `components/app-shell.tsx`: shell autenticado com troca de workspace.
- `app/app/views` e `components/editor/redscale-editor.tsx`: listagem, criacao e edicao das visualizacoes.
- `lib/redscale.ts`: operacoes de leitura e escrita do dominio Redscale.
- `lib/store.ts` e `lib/store-seed.ts`: store local, seed demo e eventos basicos de auditoria.
- `app/api/health/route.ts`: healthcheck do pacote.
- `prisma/schema.prisma`: contrato relacional preservado para evolucao posterior.

## Regras de Negocio Centrais

- O produto nao deve ser comunicado inicialmente como CRM.
- O MVP deve falar em cards e conexoes, nao em nodes e edges, quando a linguagem for de negocio.
- O shell multi-tenant deve manter isolamento logico por workspace.
- O estado do canvas deve ser persistido com nodes, edges, viewport e propriedades essenciais.
- Billing real, auth gerenciado, SSO, colaboracao realtime e automacao real ficam fora desta fase.
- Nao ha IA no runtime do produto MVP.

## Dados e Sensibilidade

- Dados manipulados: usuarios, memberships, workspaces, visualizacoes, templates, notificacoes, subscriptions stubadas e audit events basicos.
- Sensibilidade sugerida: media, por envolver dados de conta e conteudo operacional dos fluxos.
- Impacto de perda: perda de confianca, retrabalho e risco de churn caso visualizacoes salvas sejam perdidas ou corrompidas.
- Exigencia regulatoria principal: LGPD e boas praticas de autenticacao e seguranca para um SaaS operando no Brasil.

## Riscos Atuais

- Escopo crescer alem do corte necessario de MVP.
- O produto virar um quadro generico sem diferenciacao real no canvas.
- Auth e billing finais atrasarem por falta de decisao de provedor.
- Persistencia local em JSON deixar de ser suficiente quando o produto avancar para ambiente compartilhado.
- Drift entre o blueprint, o runtime local e a documentacao operacional se os artefatos de contexto nao forem mantidos alinhados.
