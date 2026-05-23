# PIF HUMAN Master Blueprint - Redscale

## 1. CLASSIFICACAO E ROTEAMENTO

### Snapshot de classificacao
- delivery_type: business_system
- interaction_model: ui_rich
- runtime: cloud
- connectivity_profile: always_online
- user_scale: small_team
- integration_intensity: few
- data_risk: medium
- operational_criticality: medium
- ai_usage: none
- tenant_model: multi_tenant
- platform_style: custom_code

### Resultado do roteamento
- primary_preset: cloud_business_app
- rationale: runtime = cloud
- active_overlays: frontend_light, multi_tenant
- depth_profile: standard

### Modulos pulados

- Modulo: preset_design_discovery_service
  - Motivo: Skipped because primary_preset = cloud_business_app
- Modulo: preset_local_offline_tool
  - Motivo: Skipped because primary_preset = cloud_business_app
- Modulo: preset_onprem_business_system
  - Motivo: Skipped because primary_preset = cloud_business_app
- Modulo: preset_api_integration_service
  - Motivo: Skipped because primary_preset = cloud_business_app
- Modulo: preset_cloud_corporate_integrated
  - Motivo: Skipped because primary_preset = cloud_business_app
- Modulo: preset_local_small_team_app
  - Motivo: Skipped because primary_preset = cloud_business_app
- Modulo: overlay_offline_sync
  - Motivo: Rule not matched: runtime = offline_first OR connectivity_profile = intermittent
- Modulo: overlay_integrations_heavy
  - Motivo: Rule not matched: integration_intensity = many
- Modulo: overlay_security_strong
  - Motivo: Rule not matched: data_risk = high
- Modulo: overlay_ops_advanced
  - Motivo: Rule not matched: operational_criticality = high
- Modulo: overlay_ai_hitl
  - Motivo: Rule not matched: ai_usage in {assistive, automated_with_hitl}
- Modulo: overlay_low_code_workflow
  - Motivo: Rule not matched: platform_style in {low_code_workflow, mixed}
## 2. CONTEXTO

### Identidade do projeto
- Nome do projeto: Redscale
- Sponsor / dono final: Assuncao sugerida - lideranca de produto da Redscale.Company ate nomeacao nominal.
- Aprovadores principais: lideranca de produto, lideranca de engenharia, design/produto, responsavel comercial-financeiro.
- Diretorio de saida aprovado: D:\Projetos

### Problema
- Dor principal: a organizacao de processos e raciocinios esta pulverizada em ferramentas desconectadas, estaticas ou rigidas.
- Impacto atual: retrabalho, baixa clareza, pouca reutilizacao e dificuldade de transformar fluxos em sistema vivo.
- Urgencia / motivador: validar o posicionamento inicial do produto e evitar ampliacao de escopo antes de provar valor.

### Resultado esperado
- Resultado de negocio: um SaaS com retencao e uso recorrente a partir de fluxos uteis salvos.
- Resultado para o usuario: criar, conectar, salvar e reabrir fluxos visuais sem treinamento pesado.
- Criterio executivo de sucesso: visualizacoes uteis salvas por usuarios ativos, com referencia de pelo menos 5 cards e 4 conexoes.

### Stakeholders
- Usuarios primarios: profissionais individuais e pequenos times que estruturam processos e sistemas de trabalho.
- Usuarios secundarios: times comerciais, atendimento, suporte, operacoes e early adopters do plano FFA.
- Areas impactadas: produto, design, engenharia, comercial/billing e operacao futura.
- Dependencias externas: auth, billing, banco, deploy, e-mail transacional, analytics.

## 3. PRODUTO

### Objetivo do produto
- Transformacao esperada: sair de ferramentas fragmentadas para um canvas visual persistido e reutilizavel.
- Hipotese de valor: reduzir fragmentacao e acelerar a estruturacao de processos com maior clareza e reaproveitamento.

### Escopo do MVP
- Funcionalidades obrigatorias: login; listagem e criacao de visualizacoes; canvas React Flow; cards; conexoes; save/reopen; template generico; painel lateral.
- Funcionalidades desejaveis: empty state animado, sinais visuais de conexao ativa e boa experiencia de onboarding.
- Nao escopo: colaboracao em tempo real, API publica, webhooks, automacoes reais, SSO, marketplace de templates, auditoria completa.

### Jornadas criticas
- Jornada 1: entrar no app e abrir uma visualizacao.
- Jornada 2: criar e conectar cards para estruturar um fluxo.
- Jornada 3: salvar, sair e voltar depois para reabrir o mesmo fluxo.

### Casos de uso
- Caso de uso: criar fluxo visual do zero
  - Ator: usuario autenticado
  - Gatilho: Nova visualizacao
  - Resultado esperado: canvas pronto para cards e conexoes
  - Criticidade: alta
- Caso de uso: mapear processo com template generico
  - Ator: usuario autenticado
  - Gatilho: escolha de template
  - Resultado esperado: aceleracao da modelagem inicial
  - Criticidade: media
- Caso de uso: salvar e reabrir fluxo
  - Ator: usuario autenticado
  - Gatilho: retorno ao app
  - Resultado esperado: restauracao consistente de estado
  - Criticidade: alta

### Regras de negocio
- Regra 1: o produto nao deve ser apresentado inicialmente como CRM.
- Regra 2: colaboracao em tempo real nao entra no MVP.
- Regra 3: checkout inicial somente por cartao de credito.

### Perfis e permissoes
- Perfil: usuario autenticado
  - Pode ver: proprias visualizacoes e configuracoes
  - Pode criar: visualizacoes, cards e conexoes
  - Pode editar: proprias visualizacoes
  - Pode aprovar: nao aplicavel no uso cotidiano
  - Pode excluir: proprias visualizacoes
  - Restricoes: sem acesso a outros tenants
- Perfil: admin interno
  - Pode ver: dados operacionais necessarios para suporte
  - Pode criar: templates e configuracoes internas
  - Pode editar: configuracoes internas
  - Pode aprovar: releases e mudancas administrativas
  - Pode excluir: conteudos moderados quando necessario
  - Restricoes: acesso auditado e restrito

### UX e interface
- Telas / paginas / dashboards esperados: landing/publica, login, forgot/reset, pricing, app, views, new view, editor, settings, notifications, billing.
- Requisitos de responsividade: desktop first com adaptacao minima a telas menores.
- Requisitos de acessibilidade: baseline de acessibilidade nos fluxos criticos; recomendacao WCAG AA.
- Design system ou referencia visual: Assuncao sugerida - Tailwind + shadcn/ui com linguagem discreta focada no canvas.
- Criar `run-mvp.cmd` / `run-mvp.command` para abrir frontend web no MVP: Sim

## 4. PROCESSO, DADOS E INTEGRACOES

### Processo atual
- Fluxo atual: usuarios combinam planilhas, notas, docs, boards genericos e fluxogramas estaticos.
- Entradas: ideias, processos, decisoes, etapas operacionais.
- Saidas: artefatos visuais pouco conectados e pouco reutilizaveis.
- Gargalos: fragmentacao, rigidez, baixa evolutividade.
- Excecoes: tentativa de usar o produto cedo como CRM ou automacao plena.
- Ferramentas e sistemas atuais: planilhas, documentos, notas, quadros genericos, CRMs rigidos, fluxogramas estaticos.

### Workflow futuro
- Fluxo ponta a ponta desejado: acessar, criar visualizacao, montar fluxo, salvar, consultar e evoluir continuamente.
- Gates ou aprovacoes obrigatorias: aprovacoes humanas para billing, go-live e definicoes de seguranca/ownership.
- Tratamento de excecoes: manter MVP focado e empurrar automacoes e worktree pesado para fases seguintes.

### Entidades principais
- Entidade: User / Tenant / Subscription / Visualization / Card / Connection / Template / AuditEvent
  - Descricao: base funcional do SaaS e do canvas
  - Campos obrigatorios: identidade, ownership, configuracoes e estado do fluxo
  - Historico necessario: auth, billing e eventos estruturais principais

### Dados sensiveis
- Tipos de dados sensiveis envolvidos: dados de conta, metadados de assinatura e fluxos operacionais criados por clientes.
- Classificacao: risco medio.
- Restricoes de uso: isolamento por tenant, sem exposicao em logs e tratamento LGPD basico.

### Integracoes
- Sistema externo: auth provider
  - Objetivo da integracao: autenticar usuarios
  - Tipo de integracao: API/SDK
  - Frequencia: continua
  - Dependencias: configuracao de segredo e sessao
- Sistema externo: billing provider
  - Objetivo da integracao: assinatura e upgrades
  - Tipo de integracao: API
  - Frequencia: event driven
  - Dependencias: escolha do provedor

### Multi-tenant / isolamento
- Modelo esperado: multi-tenant logico.
- Impacto na permissao e no dado: cada tenant/workspace so enxerga o proprio conjunto de visualizacoes e metadados.

## 5. ARQUITETURA, SEGURANCA E CONTINUIDADE

### Stack
- Frontend: Next.js, React, TypeScript, React Flow, Tailwind, shadcn/ui.
- Backend: Next.js API routes ou backend TypeScript dedicado.
- Banco: PostgreSQL com Prisma.
- Hospedagem: Vercel e banco gerenciado cloud.
- Automacao / workflow: fora do MVP, apenas preparado na arquitetura.
- Restricoes tecnicas: sem colaboracao realtime no MVP; pt-BR; cloud SaaS.

### Estilo arquitetural
- Modelo escolhido: aplicacao web cloud multi-tenant com frontend rico e backend de persistencia.
- Justificativa: maximiza velocidade de MVP sem perder coerencia com o roadmap.
- Alternativas consideradas: backend separado em NestJS ou provedores diferentes de banco/hosting.

### Modulos e boundaries
- Modulo 1: autenticacao e sessao.
- Modulo 2: visualizacoes, cards, conexoes e templates.
- Modulo 3: billing, configuracoes, observabilidade e operacao.

### Seguranca
- Autenticacao: email e senha no MVP; Google/Microsoft depois.
- Autorizacao: ownership por visualizacao e isolamento por tenant.
- Politica de segredos: secret manager e env vars, nunca no frontend/repo.
- Criptografia: TLS em transito e criptografia at-rest do provedor.
- Auditoria: auth, billing e acoes administrativas/estruturais.
- Retencao e descarte: Assuncao sugerida - logs 90 dias e trilha administrativa 12 meses.
- Exigencias contratuais / regulacao: LGPD basica e conformidade do provedor de billing.

### Continuidade
- Backup: backup automatizado do PostgreSQL.
- Restauracao: restore testado em ambiente nao produtivo.
- Estrategia de atualizacao / deploy: pipeline com preview, staging e producao.
- Atalho de execucao do MVP: criar run-mvp.cmd e run-mvp.command.
- Rollback: rollback rapido de release e restore se necessario.
- Owner de operacao: Assuncao sugerida - lideranca de engenharia/produto ate nomeacao formal.

## 6. QUALIDADE, OPERACAO E AGENTES

### Definition of Done
- Codigo implementado: sim, conforme escopo.
- Testes executados: unitarios, integracao, E2E e smoke criticos.
- Revisao realizada: revisao de engenharia e produto.
- Documentacao atualizada: sim, incluindo README e criterios.
- Evidencia de aceite: validacao dos fluxos criticos do MVP.

### Estrategia de testes
- Unitarios: estado, componentes e utilitarios.
- Integracao: persistencia, auth, billing, templates.
- Contrato: smoke/contrato das APIs principais.
- E2E: login, criar fluxo, conectar, salvar, reabrir.
- Performance: smoke do canvas com multiplos cards.
- Seguranca: auth, autorizacao e isolamento de tenant.
- Teste manual / UAT: roteiro de aceite do negocio.

### Operacao e observabilidade
- Logs: auth, API, save/reopen, billing e admin.
- Metricas: ativacao, visualizacoes salvas, erros e latencia.
- Traces: fluxos principais de persistencia.
- Alertas: indisponibilidade, falha de save/reopen, billing e auth.
- SLA / SLO: Assuncao sugerida - alvo inicial 99,5% sem SLA externo.
- Runbooks obrigatorios: login indisponivel, falha de persistencia, rollback, restore, incidente de billing.

### Agentes e HITL
- Tarefas permitidas: uso interno assistivo para redacao, pesquisa, analise e apoio a testes.
- Tarefas proibidas: alterar producao, billing, segredo ou dado de cliente sem aprovacao humana.
- Checkpoints obrigatorios: sponsor nominal, auth, billing, retencao, go-live e mudanca de escopo.
- Registro de prompts e outputs: obrigatorio se IA for usada internamente.
- Registro de aprovacoes e falhas: obrigatorio quando IA participar do fluxo interno de trabalho.

## 7. PENDENCIAS, RISCOS E ASSUNCOES

### Pendencias
- Sponsor nominal.
- Data alvo real de go-live.
- Provedor final de billing.
- Provedor final de autenticacao.

### Riscos
- Risco: escopo amplo demais
  - Impacto: atraso e perda de foco
  - Mitigacao: manter o corte estrito do MVP
  - Owner: produto
- Risco: produto parecer um board generico
  - Impacto: baixa diferenciacao
  - Mitigacao: reforcar valor em propriedades, conexoes e evolucao futura clara
  - Owner: produto/design
- Risco: baixa retencao no FFA
  - Impacto: pouca validacao de valor
  - Mitigacao: onboarding, templates e ativacao rapida
  - Owner: produto/growth

### Assuncoes sugeridas
- Assuncao: sponsor inicial tratado como lideranca de produto
  - Motivo: briefing sem nome proprio, mas ownership e obrigatorio no PIF
  - Precisa de aprovacao: sim
- Assuncao: perfil de conectividade sempre online
  - Motivo: produto SaaS web sem requisito offline
  - Precisa de aprovacao: nao
- Assuncao: owner de continuidade em engenharia/produto no inicio
  - Motivo: ausencia de owner operacional formal
  - Precisa de aprovacao: sim

## 8. ORGANIZACAO DA SAIDA

### Estrutura padrao
- `README.md`
- `1. discovery/`
- `2. prd-produto/`
- `3. arquitetura-solucao/`
- `4. dados-e-integracoes/`
- `5. seguranca-e-compliance/`
- `6. qualidade-e-testes/`
- `7. devops-e-deploy/`
- `8. operacao-e-observabilidade/`
- `9. backlog-e-roadmap/`
- `10. agents-e-governanca/`

### README obrigatorio
O README da saida contem objetivo do projeto, ordem de leitura, resumo executivo, owners e aprovadores, dependencias externas, pendencias criticas, avisos gerais e limites de automacao/HITL.
