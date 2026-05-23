# HANDOFF

## Contexto tecnico

O pacote principal desta entrega fica em `D:\Projetos\Redscale-app\APP-Redscale-20260520-012924\mvp`.

O frontend executavel fica em `D:\Projetos\Redscale-app\APP-Redscale-20260520-012924\mvp\MVP\web`.

O contexto de negocio, escopo e premissas do projeto continuam em `D:\Projetos\Redscale-app\PIF-Redscale-20260520-012924`.

Os artefatos do framework desta entrega ficam em `D:\Projetos\Redscale-app\APP-Redscale-20260520-012924\mvp\.devmvp`.

As regras operacionais desta entrega ficam em `D:\Projetos\Redscale-app\APP-Redscale-20260520-012924\mvp\MVP\rules`.

## Estado atual do produto

O MVP entregue e um app web em Next.js com login local, shell multi-tenant, listagem de visualizacoes e editor visual baseado em React Flow.

Os fluxos centrais ja presentes no pacote sao:

- login com usuario demo
- troca de workspace
- criar visualizacao em branco ou por template
- editar cards, conexoes e propriedades
- salvar automaticamente
- reabrir visualizacao persistida
- navegar por pricing, notifications, settings e billing stubado

O runtime local usa:

- cookie assinado para sessao
- store JSON em `MVP\web\data\redscale-store.json`
- endpoint `GET /api/health` para smoke tecnico

Prisma e os modelos relacionais continuam no pacote como trilha de evolucao, mas nao sao a fonte de persistencia do runtime atual.

## Atualizacao documental desta rodada

Nesta rodada, a pasta `MVP\rules` foi totalmente realinhada ao Redscale.

Os arquivos atualizados agora descrevem:

- `AGENTS.md`: instrucoes tecnicas corretas para este pacote e esta stack
- `CONTEXT.md`: objetivo, estado atual, stack, modulos, dados e riscos do Redscale
- `DECISIONS.md`: decisoes estruturais e de escopo do MVP
- `HANDOFF.md`: fotografia tecnica e operacional desta entrega
- `TASK_LOG.md`: historico resumido das tarefas relevantes do pacote

O conteudo herdado de DataOS, Airflow, Graphify, Iceberg e Power BI foi removido desses documentos para evitar ambiguidade operacional.

## Validacao executada nesta rodada

- Foi feita varredura do pacote `rules` e do restante do projeto para levantar stack, rotas, store local, auth local, healthcheck e superfices stubadas.
- O contexto foi cruzado com `README.md`, `MVP\web\README.md`, `PIF_Resumo_Entrevista.md` e os artefatos em `.devmvp`.
- Esta rodada foi documental. Nenhum arquivo de runtime do app foi alterado.
- Nao executei `npm run lint`, `npm run build` ou `VERIFY-MVP.ps1` nesta rodada porque a solicitacao foi de alinhamento de documentacao, nao de validacao de runtime.

## Riscos e pontos de atencao

- Auth final ainda depende de escolha de provedor definitivo.
- Billing segue como stub e nao deve ser comunicado como funcionalidade operacional.
- A persistencia local em JSON e suficiente para validacao local, mas nao representa a arquitetura final de producao.
- Se o produto evoluir sem atualizar `rules`, ha risco de drift entre o blueprint, o runtime local e os documentos operacionais.

## Proximo passo recomendado

1. Se a proxima rodada envolver runtime, executar `powershell -NoProfile -ExecutionPolicy Bypass -File .\VERIFY-MVP.ps1` na raiz do pacote.
2. Definir o provedor real de auth antes de evoluir recuperacao de senha e sessao para ambiente compartilhado.
3. Definir o provedor real de billing antes de transformar pricing e billing em fluxo operacional.
4. Planejar a migracao do store JSON para a trilha persistente definitiva quando o MVP sair da validacao local.
