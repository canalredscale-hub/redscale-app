# Redscale - Pacote PIF Consolidado

## Objetivo do projeto
Consolidar o briefing do Redscale em uma saida PIF pronta para orientar discovery, PRD, arquitetura, seguranca, testes, deploy e governanca.

## Ordem de leitura recomendada
1. `PIF_HUMAN_Master-Blueprint.md`
2. `PIF_AGENTS_Master-Blueprint.json`
3. `PIF_Routing_Result.json`
4. `PIF_Resumo_Entrevista.md`
5. Pastas numeradas `1` a `10`

## Resumo executivo nao tecnico
Redscale nasce como um whiteboard inteligente para que profissionais e pequenos times construam fluxos visuais dinamicos, persistidos e reutilizaveis. O MVP deve provar criacao, conexao, salvamento e reabertura de fluxos, sem cair cedo demais em CRM, colaboracao realtime ou automacao pesada.

## Owners e aprovadores
- Sponsor provisoriamente assumido: lideranca de produto da Redscale.Company
- Aprovadores sugeridos: produto, engenharia, design/produto e comercial-financeiro
- Owner operacional inicial sugerido: lideranca de engenharia/produto ate nomeacao formal

## Dependencias externas
- Biblioteca React Flow
- Provedor de autenticacao
- Banco PostgreSQL gerenciado
- Provedor de billing por assinatura
- Hosting cloud, e-mail transacional e analytics

## Pendencias criticas
- Nomear sponsor nominal
- Fechar provedor de billing
- Fechar provedor de autenticacao
- Definir data real de go-live e ownership operacional definitivo

## Avisos gerais
- O escopo e amplo e precisa de corte firme de MVP
- O produto nao deve ser comunicado inicialmente como CRM
- Colaboracao em tempo real e automacoes reais ficam fora do MVP
- A diferenca competitiva precisa aparecer no comportamento do canvas e das conexoes, nao so na narrativa

## Limites de automacao e HITL
- Nao ha IA no runtime do produto MVP
- Qualquer uso interno de IA exige revisao humana e trilha de aprovacao
- Billing, dados de cliente, segredos e producao nunca podem ser alterados por automacao sem checkpoint humano
