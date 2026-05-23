# Registro de Decisoes

Este arquivo registra decisoes do projeto em PT-BR.

## 2026-05-20

- Decisao: posicionar o Redscale como whiteboard inteligente, nao como CRM.
- Motivo: o briefing pede uma tese centrada em fluxos visuais dinamicos e diferenciais no comportamento do canvas, nao em operacao comercial classica.
- Impacto: linguagem de produto, UX, roadmap e comunicacao devem reforcar cards, conexoes, fluxos e reuso de visualizacoes.

## 2026-05-20

- Decisao: cortar o MVP para criacao, conexao, save e reopen de fluxos visuais.
- Motivo: o valor minimo desta fase e provar que o usuario consegue estruturar e retomar trabalho real no canvas.
- Impacto: realtime, automacao pesada, comentarios, API publica, webhooks, marketplace e permissoes avancadas ficam fora do escopo desta entrega.

## 2026-05-20

- Decisao: manter shell multi-tenant desde a V1.
- Motivo: o produto nasce como SaaS com workspaces e isolamento logico por tenant, mesmo na validacao local.
- Impacto: o app precisa respeitar contexto ativo de workspace em dashboard, listagem, abertura e salvamento de visualizacoes.

## 2026-05-20

- Decisao: adotar login por e-mail e senha para a validacao inicial.
- Motivo: o MVP precisava ficar executavel de imediato sem bloquear a validacao por dependencia externa de auth.
- Impacto: a entrega atual usa login local demo e deixa aberta a migracao futura para provedor gerenciado.

## 2026-05-20

- Decisao: manter um template generico inicial com massa critica minima de uso.
- Motivo: a metrica sugerida do produto pede visualizacoes uteis, e um template com estrutura minima reduz atrito de ativacao.
- Impacto: o fluxo "criar com template" nasce com cards e conexoes suficientes para validar rapidamente o criterio de uso.

## 2026-05-22

- Decisao: usar persistencia local em `data/redscale-store.json` no runtime desta entrega.
- Motivo: o pacote precisava rodar localmente de forma imediata no ambiente atual, sem depender de banco externo ou engine adicional.
- Impacto: save/reopen, dashboard, notificacoes e billing stubado leem e gravam no store JSON; qualquer migracao futura deve preservar esse contrato ou documentar a quebra.

## 2026-05-22

- Decisao: preservar `prisma/schema.prisma` e a modelagem relacional como trilha de evolucao, sem ativa-los no runtime local.
- Motivo: a arquitetura futura continua apontando para um backend mais estruturado, mas a execucao local desta fase foi estabilizada com store JSON.
- Impacto: o pacote contem modelos de User, Workspace, Membership, Visualization, Template, Notification, Subscription e AuditEvent, porem a validacao local nao depende de `db:push` real.

## 2026-05-22

- Decisao: expor billing, forgot-password, reset-password, notifications e settings como superficies do MVP, mesmo quando parte delas estiver stubada.
- Motivo: o produto precisa validar narrativa, navegacao e espaco de evolucao sem fingir que provedores externos ja estao fechados.
- Impacto: essas rotas devem ser tratadas como superfices reais de produto, mas sem afirmar cobranca ou recuperacao de senha operacional nesta fase.

## 2026-05-22

- Decisao: manter o runtime do produto sem IA embarcada.
- Motivo: o material de origem nao exige IA em runtime e a governanca do MVP veda automacao autonoma sobre billing, permissao, segredo ou dado de cliente.
- Impacto: qualquer uso de IA fica restrito ao processo interno da equipe e continua exigindo revisao humana.

## 2026-05-22

- Decisao: alinhar a pasta `MVP/rules` ao contexto real do Redscale e remover herancas documentais de outros projetos.
- Motivo: os arquivos operacionais estavam descrevendo um stack e um dominio diferentes do pacote atual, o que gerava risco de manutencao e execucao equivocada.
- Impacto: `AGENTS.md`, `CONTEXT.md`, `DECISIONS.md`, `HANDOFF.md` e `TASK_LOG.md` passam a refletir o Redscale MVP, seu escopo, sua stack e seus limites reais.
