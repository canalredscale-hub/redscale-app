# Redscale — Briefing Completo do App SaaS

**Versão:** 0.1  
**Idioma:** pt-BR  
**Projeto:** Redscale  
**Domínio de produção previsto:** `app.redscale.company`  
**Categoria inicial:** Whiteboard inteligente  
**Categoria futura:** Sistema visual de processos, fluxos, automações e operações  
**Motor visual principal:** React Flow / `@xyflow/react`  
**Foco geográfico inicial:** Brasil  
**Modelo inicial de plano:** FFA — Free-for-All  

---

## Sumário

1. [Resumo executivo](#1-resumo-executivo)  
2. [Identidade do projeto](#2-identidade-do-projeto)  
3. [Tese do produto](#3-tese-do-produto)  
4. [Objetivo do produto](#4-objetivo-do-produto)  
5. [Categoria inicial e categoria futura](#5-categoria-inicial-e-categoria-futura)  
6. [Público-alvo inicial](#6-público-alvo-inicial)  
7. [Princípios estratégicos](#7-princípios-estratégicos)  
8. [Decisões estratégicas confirmadas](#8-decisões-estratégicas-confirmadas)  
9. [Experiência inicial do usuário](#9-experiência-inicial-do-usuário)  
10. [Tela de login](#10-tela-de-login)  
11. [Tela principal de trabalho](#11-tela-principal-de-trabalho)  
12. [Canvas e comportamento visual](#12-canvas-e-comportamento-visual)  
13. [Cards / nodes](#13-cards--nodes)  
14. [Conexões / edges](#14-conexões--edges)  
15. [Worktree e fluxos dentro de fluxos](#15-worktree-e-fluxos-dentro-de-fluxos)  
16. [Templates iniciais](#16-templates-iniciais)  
17. [Funcionalidades React Flow para backlog](#17-funcionalidades-react-flow-para-backlog)  
18. [Modelo de dados inicial](#18-modelo-de-dados-inicial)  
19. [Requisitos funcionais](#19-requisitos-funcionais)  
20. [Requisitos não funcionais](#20-requisitos-não-funcionais)  
21. [MVP recomendado](#21-mvp-recomendado)  
22. [O que fica fora do MVP](#22-o-que-fica-fora-do-mvp)  
23. [Planos comerciais](#23-planos-comerciais)  
24. [Checkout e monetização](#24-checkout-e-monetização)  
25. [Roadmap por fases](#25-roadmap-por-fases)  
26. [Stack técnica sugerida](#26-stack-técnica-sugerida)  
27. [Arquitetura lógica](#27-arquitetura-lógica)  
28. [Rotas sugeridas](#28-rotas-sugeridas)  
29. [Métricas de sucesso](#29-métricas-de-sucesso)  
30. [Posicionamento e mensagens comerciais](#30-posicionamento-e-mensagens-comerciais)  
31. [Riscos e guardrails](#31-riscos-e-guardrails)  
32. [Backlog inicial organizado](#32-backlog-inicial-organizado)  
33. [Critérios de aceite do MVP](#33-critérios-de-aceite-do-mvp)  
34. [Próximos passos recomendados](#34-próximos-passos-recomendados)  
35. [Referências](#35-referências)  

---

# 1. Resumo executivo

O **Redscale** será um app SaaS vendido inicialmente no Brasil, hospedado em produção no domínio:

```txt
app.redscale.company
```

O produto nasce como um **whiteboard inteligente** para criação de fluxos visuais dinâmicos, usando React Flow como motor de interação visual.

A ideia central é permitir que usuários B2B ou B2C criem diagramas, mapas, processos, estruturas, árvores de decisão, sistemas de trabalho e fluxos operacionais usando cards conectáveis, editáveis e futuramente automatizáveis.

O Redscale não deve ser posicionado inicialmente como CRM, ferramenta de gestão de tarefas ou plataforma de automação. Esses são possíveis modos de uso futuros, mas não devem limitar a percepção inicial do produto.

A primeira percepção desejada é:

> “Estou em uma tela livre onde consigo construir qualquer raciocínio, processo, mapa, sistema ou estrutura visual.”

A evolução desejada é:

```txt
Whiteboard inteligente
    ↓
Construtor visual de fluxos
    ↓
Sistema visual de processos
    ↓
Plataforma visual de operações, integrações, gatilhos e automações
```

---

# 2. Identidade do projeto

## 2.1 Nome

```txt
Redscale
```

## 2.2 Domínio de produção

```txt
app.redscale.company
```

## 2.3 Tipo de produto

```txt
SaaS — Software as a Service
```

## 2.4 Categoria inicial

```txt
Whiteboard inteligente
```

## 2.5 Categoria futura

```txt
Sistema visual de processos, fluxos, automações e operações
```

## 2.6 Público inicial

```txt
Brasil
```

## 2.7 Modelo comercial inicial

```txt
FFA — Free-for-All
```

Depois:

```txt
Pro
Business
```

---

# 3. Tese do produto

A tese do Redscale é que muitas pessoas e empresas precisam estruturar processos, raciocínios, decisões, operações e sistemas de trabalho, mas acabam fazendo isso de forma fragmentada em:

- planilhas;
- quadros genéricos;
- documentos;
- ferramentas de notas;
- CRMs rígidos;
- fluxogramas estáticos;
- ferramentas de desenho sem inteligência operacional.

O Redscale propõe uma alternativa:

> Um canvas visual onde qualquer pessoa consegue criar fluxos inteligentes com cards conectados, editáveis, navegáveis e futuramente integráveis.

O produto começa como whiteboard, mas deve ser desenhado desde o início para suportar camadas futuras de:

- persistência;
- subfluxos;
- worktree;
- templates;
- dados externos;
- gatilhos;
- automações;
- integrações;
- permissões;
- colaboração;
- API;
- webhooks.

---

# 4. Objetivo do produto

Criar um SaaS onde usuários possam:

1. Criar visualizações.
2. Criar cards livremente no canvas.
3. Arrastar e reposicionar cards.
4. Redimensionar cards.
5. Escolher formas visuais para os cards.
6. Escolher cores.
7. Escolher elementos visíveis no card.
8. Criar conexões entre cards.
9. Editar conexões.
10. Criar conexões automáticas por proximidade ou sobreposição.
11. Salvar fluxos.
12. Reabrir fluxos.
13. Usar templates genéricos.
14. Criar fluxos dentro de cards em planos futuros.
15. Evoluir diagramas para sistemas visuais de trabalho.

---

# 5. Categoria inicial e categoria futura

## 5.1 Categoria inicial: whiteboard inteligente

O produto deve começar como um espaço visual livre, simples e flexível.

O usuário deve conseguir começar sem precisar entender conceitos complexos como:

- CRM;
- BPM;
- automação;
- workflow engine;
- process mining;
- data orchestration;
- integração;
- no-code automation.

A promessa inicial deve ser simples:

> Crie fluxos visuais dinâmicos em uma tela inteligente.

## 5.2 Categoria futura: sistema visual de processos

Com o tempo, o Redscale poderá evoluir para um sistema capaz de:

- receber dados externos;
- representar objetos reais;
- acionar gatilhos;
- executar automações;
- integrar com outras ferramentas;
- organizar fluxos de trabalho;
- funcionar como CRM visual;
- funcionar como mapa operacional;
- funcionar como ferramenta de governança de processos.

Mas isso não deve ser usado como posicionamento inicial.

---

# 6. Público-alvo inicial

## 6.1 B2C / profissional individual

Usuários que precisam organizar ideias, sistemas, projetos ou fluxos pessoais/profissionais.

Exemplos:

- freelancers;
- consultores;
- analistas;
- criadores de conteúdo;
- gestores de projetos;
- designers de processo;
- produtores digitais;
- profissionais autônomos;
- estudantes avançados;
- empreendedores solo.

## 6.2 B2B / times pequenos

Empresas e times que precisam estruturar processos de forma simples.

Exemplos:

- agências;
- consultorias;
- PMEs;
- times comerciais;
- times de atendimento;
- times de suporte;
- times de operações;
- empresas com processos manuais;
- empresas que usam muitas planilhas;
- empresas que ainda não possuem processos bem documentados.

## 6.3 Perfil inicial mais provável

O usuário inicial mais provável é alguém que já sente dor de organização visual, mas não quer uma ferramenta corporativa pesada.

Ele quer:

- abrir uma tela;
- criar cards;
- conectar elementos;
- organizar raciocínios;
- salvar;
- reutilizar;
- apresentar;
- evoluir depois.

---

# 7. Princípios estratégicos

## 7.1 Liberdade primeiro, estrutura depois

O usuário deve começar com liberdade visual.

A estrutura vem progressivamente por meio de:

- templates;
- propriedades;
- tipos de card;
- conexões;
- subfluxos;
- regras;
- dados;
- automações.

## 7.2 Evitar enquadramento restritivo

O Redscale não deve ser apresentado como apenas:

- CRM;
- Trello;
- Miro;
- Notion visual;
- ferramenta de fluxograma;
- software de automação;
- BPM corporativo.

Essas categorias podem ajudar a explicar casos de uso, mas não devem limitar o produto.

## 7.3 Simplicidade no MVP

O MVP deve provar uma coisa:

> Usuários conseguem criar, editar, conectar, salvar e reutilizar fluxos visuais úteis.

## 7.4 Evolução por camadas

O produto deve evoluir por camadas:

```txt
Canvas livre
Cards
Conexões
Templates
Persistência
Subfluxos
Worktree
Dados externos
Gatilhos
Automações
Colaboração
Governança
```

---

# 8. Decisões estratégicas confirmadas

## 8.1 Primeiro caso de uso

**Decisão:** whiteboard inteligente.

O Redscale deve nascer como um whiteboard inteligente para construção de fluxos visuais.

Não deve nascer como CRM, gestor de tarefas ou ferramenta de automação.

## 8.2 Modelo de planos

**Decisão:** FFA → Pro → Business.

A sequência comercial será:

```txt
FFA — Free-for-All
Pro
Business
```

## 8.3 Foco inicial

**Decisão:** Brasil.

Consequências:

- interface em português do Brasil;
- exemplos com contexto brasileiro;
- onboarding simples;
- comunicação direta;
- foco em adoção prática;
- precificação em reais;
- checkout adaptado ao Brasil.

## 8.4 Checkout inicial

**Decisão:** apenas cartão de crédito.

O produto não precisa começar com:

- Pix;
- boleto;
- invoice;
- cobrança manual;
- múltiplos meios de pagamento.

O primeiro checkout deve ser simples e focado em assinatura por cartão.

## 8.5 Colaboração

**Decisão:** somente depois.

A colaboração em tempo real não entra no MVP.

## 8.6 Primeiro template

**Decisão:** genérico.

O primeiro template deve servir para múltiplos usos e não deve ser verticalizado.

## 8.7 Uso da palavra CRM

**Decisão:** não usar “CRM” no marketing inicial.

CRM é apenas um exemplo de caso de uso futuro.

O posicionamento inicial deve ser mais amplo.

---

# 9. Experiência inicial do usuário

## 9.1 Jornada inicial

```txt
Usuário acessa app.redscale.company
    ↓
Faz login
    ↓
Entra na tela de trabalho
    ↓
Vê uma tela limpa com animação central de fluxos
    ↓
Clica em “Nova visualização”
    ↓
Escolhe template genérico ou tela em branco
    ↓
Cria cards
    ↓
Move cards livremente
    ↓
Personaliza cards
    ↓
Conecta cards
    ↓
Salva a visualização
    ↓
Volta depois e reabre a visualização
```

## 9.2 Empty state inicial

Quando o usuário ainda não tiver visualizações, a tela central deve exibir uma animação demonstrando vários fluxos visuais.

Essa animação deve mostrar:

- cards surgindo;
- cards se conectando;
- conexões animadas;
- zoom/pan leve;
- exemplos de estruturas;
- sensação de inteligência e movimento.

Objetivo:

> Ensinar visualmente o que o produto faz antes do usuário criar algo.

---

# 10. Tela de login

## 10.1 Objetivo

Permitir acesso simples ao app.

## 10.2 Elementos

- Logo ou nome Redscale.
- Campo de e-mail.
- Campo de senha.
- Botão “Entrar”.
- Link “Esqueci minha senha”.
- Futuro: login com Google.
- Futuro: login com Microsoft.
- Futuro: seletor de workspace.

## 10.3 Requisitos

- Deve ser limpa.
- Deve carregar rápido.
- Deve funcionar bem em desktop.
- Deve ter validação básica.
- Deve redirecionar para a tela de trabalho após login.

## 10.4 Campos

```txt
email
password
```

## 10.5 Rotas sugeridas

```txt
/login
/forgot-password
/reset-password
```

---

# 11. Tela principal de trabalho

## 11.1 Estrutura geral

A tela principal será o centro do produto.

Ela deve ter:

- topo discreto;
- canvas amplo;
- poucos elementos fixos;
- foco na área visual.

## 11.2 Header superior

No canto superior esquerdo:

1. Logo pequeno Redscale.
2. Botão “Ver tudo”.
3. Botão “Nova visualização”.

No centro:

- canvas;
- animação de fluxos no empty state;
- visualização ativa quando houver fluxo aberto.

No canto superior direito:

1. Ícone de Configuração.
2. Ícone de Notificação.
3. Futuro: avatar do usuário.
4. Futuro: seletor de workspace.

## 11.3 Botão “Ver tudo”

Função:

- abrir lista de visualizações;
- permitir busca;
- permitir filtro;
- abrir visualização existente;
- arquivar visualização;
- duplicar visualização futuramente.

## 11.4 Botão “Nova visualização”

Função:

- criar nova visualização;
- escolher tela em branco;
- escolher template genérico;
- nomear visualização;
- abrir editor.

## 11.5 Ícone Configuração

Função inicial:

- abrir configurações básicas do usuário;
- tema claro/escuro;
- dados da conta.

Função futura:

- workspace;
- billing;
- membros;
- permissões;
- templates;
- integrações.

## 11.6 Ícone Notificação

Função inicial:

- exibir placeholder ou notificações simples.

Função futura:

- avisos de compartilhamento;
- comentários;
- mudanças no fluxo;
- alertas de integração;
- gatilhos executados;
- eventos de automação.

---

# 12. Canvas e comportamento visual

## 12.1 O canvas

O canvas é a área onde o usuário cria e manipula fluxos.

Deve suportar:

- pan;
- zoom;
- drag;
- seleção;
- múltipla seleção;
- criação de cards;
- criação de conexões;
- edição visual;
- menu contextual;
- salvamento.

## 12.2 Elementos visuais mínimos

- Background.
- Controls.
- MiniMap.
- Cards/nodes.
- Conexões/edges.
- Painel lateral de propriedades.
- Toolbar contextual.
- Menu de criação.

## 12.3 Comportamentos principais

O usuário deve conseguir:

- clicar em uma área vazia e abrir opção de criar card;
- arrastar card livremente;
- selecionar card;
- editar propriedades;
- conectar cards;
- mover conexão;
- apagar conexão;
- apagar card;
- salvar;
- reabrir.

## 12.4 Salvamento

O app deve salvar o estado do canvas.

O estado mínimo salvo deve incluir:

- nodes;
- edges;
- viewport;
- propriedades visuais;
- propriedades de dados;
- nome da visualização;
- data de atualização.

## 12.5 Salvamento automático

Não precisa entrar em versão sofisticada no primeiro MVP, mas a arquitetura deve prever.

Possível comportamento:

```txt
Alteração no canvas
    ↓
Debounce de 1 a 3 segundos
    ↓
Salvar flow_json no backend
    ↓
Exibir status “Salvo”
```

---

# 13. Cards / nodes

## 13.1 Definição

Cards são os elementos principais do Redscale.

Tecnicamente, serão nodes do React Flow.

No produto, devem ser chamados de:

```txt
Cards
```

Não usar “node” na interface para usuário final.

## 13.2 Criação de card

O usuário deve poder criar cards por:

- botão;
- menu contextual;
- atalho futuro;
- arrastar de uma biblioteca futura;
- duplicar card existente.

## 13.3 Movimentação

O usuário deve conseguir:

- clicar;
- arrastar;
- soltar;
- reposicionar livremente.

## 13.4 Personalização básica

Cada card deve permitir configurar:

- título;
- descrição;
- cor;
- forma;
- tamanho;
- ícone;
- campos visíveis;
- status;
- tags.

## 13.5 Formas iniciais

Formas sugeridas para MVP:

- retângulo;
- retângulo arredondado;
- círculo;
- losango;
- cápsula.

## 13.6 Tipos iniciais de card

Para o template genérico:

- Entrada;
- Etapa;
- Decisão;
- Ação;
- Resultado;
- Observação.

## 13.7 Campos visíveis

O usuário deve poder escolher quais elementos aparecem no card.

Exemplos:

- título;
- subtítulo;
- descrição curta;
- status;
- responsável;
- tags;
- ícone;
- data;
- indicador;
- tipo.

## 13.8 Propriedades avançadas futuras

- campos customizados;
- validações;
- gatilhos;
- ações;
- automações;
- dados externos;
- responsável;
- SLA;
- prioridade;
- checklist;
- arquivos;
- comentários;
- histórico.

---

# 14. Conexões / edges

## 14.1 Definição

Conexões são os relacionamentos entre cards.

Tecnicamente, serão edges do React Flow.

Na interface, devem ser chamadas de:

```txt
Conexões
```

## 14.2 Criação manual

O usuário deve conseguir criar conexão puxando de um card para outro.

## 14.3 Criação por sobreposição/proximidade

Requisito importante:

> Quando o usuário arrastar um card para cima de outro, o sistema deve criar ou sugerir uma conexão entre eles.

Interpretação técnica:

```txt
Card A é arrastado
    ↓
Sistema detecta proximidade/sobreposição com Card B
    ↓
Sistema valida se conexão pode ser criada
    ↓
Sistema cria ou sugere conexão
    ↓
Conexão recebe status ativa
```

## 14.4 Modo sugerido para UX

Para evitar criar conexões acidentais, o comportamento ideal pode ser:

1. Usuário arrasta um card sobre outro.
2. O card de destino acende.
3. Aparece indicação visual: “Solte para conectar”.
4. Ao soltar, a conexão é criada.
5. A conexão aparece ativa.

## 14.5 Propriedades da conexão

Cada conexão deve poder ter:

- cor;
- espessura;
- tipo;
- label;
- direção;
- seta;
- status;
- animação;
- condição;
- descrição;
- ordem.

## 14.6 Status da conexão

Status sugeridos:

```txt
Ativa
Inativa
Condicional
Bloqueada
```

## 14.7 Tipos de conexão

Tipos sugeridos:

```txt
Sequência
Dependência
Relação
Condição
Aprovação
Causa
Referência
Automação futura
```

## 14.8 Cor da conexão

A conexão deve poder herdar:

- cor manual definida pelo usuário;
- cor do card de origem;
- cor do card de destino;
- cor por status;
- cor por tipo.

No MVP, basta:

```txt
cor manual ou cor padrão
```

## 14.9 Conexão ativa

Uma conexão ativa pode ser representada por:

- cor mais forte;
- linha animada;
- label “ativa”;
- marcador visual;
- brilho sutil.

---

# 15. Worktree e fluxos dentro de fluxos

## 15.1 Conceito

O Redscale deve evoluir para suportar uma **worktree**.

Worktree significa que uma visualização pode conter cards, e cada card pode conter outro fluxo interno.

Exemplo:

```txt
Fluxo principal: Processo comercial
    ├── Card: Prospecção
    │   └── Fluxo interno: Rotina de prospecção
    ├── Card: Qualificação
    │   └── Fluxo interno: Critérios de qualificação
    └── Card: Proposta
        └── Fluxo interno: Aprovação de proposta
```

## 15.2 Experiência do usuário

O usuário clica duas vezes em um card ou usa um botão “Abrir fluxo interno”.

Ao abrir:

- o canvas muda para o fluxo interno;
- o topo exibe breadcrumb;
- o usuário pode voltar ao fluxo principal.

## 15.3 Breadcrumb sugerido

```txt
Visualização principal / Card X / Subfluxo Y
```

## 15.4 Relevância estratégica

Esse recurso é central para diferenciar o Redscale de um whiteboard comum.

Ele permite criar:

- processos macro e micro;
- árvores de decisão;
- sistemas operacionais visuais;
- fluxos compostos;
- documentação navegável;
- mapas hierárquicos;
- operações em múltiplas camadas.

## 15.5 Entrada no roadmap

Não entra necessariamente no MVP FFA inicial, mas deve entrar no plano Pro.

---

# 16. Templates iniciais

## 16.1 Decisão

O primeiro template será genérico.

## 16.2 Nome sugerido

```txt
Fluxo Livre Inteligente
```

## 16.3 Objetivo

Permitir que qualquer usuário comece sem precisar escolher uma categoria específica.

## 16.4 Estrutura do template

Elementos sugeridos:

- Entrada;
- Etapa;
- Decisão;
- Ação;
- Resultado;
- Observação.

## 16.5 Casos de uso possíveis

Esse template pode ser usado para:

- processos;
- ideias;
- funis;
- fluxos de trabalho;
- árvores de decisão;
- planejamento;
- estudos;
- operações;
- sistemas pessoais;
- projetos.

---

# 17. Funcionalidades React Flow para backlog

## 17.1 Core

- Nodes.
- Edges.
- Viewport.
- Background.
- Controls.
- MiniMap.
- Fit view.
- Pan.
- Zoom.
- Selection.
- Multi-selection.
- Delete.
- Drag.
- Connect.

## 17.2 Customização

- Custom nodes.
- Custom edges.
- Handles.
- Multiple handles.
- Dynamic handles.
- Typeless handles.
- Edge labels.
- Edge toolbar.
- Node toolbar.
- Node resizer.
- Node resize control.
- Theming.
- Dark mode.
- Light mode.
- Tailwind integration.

## 17.3 Interação avançada

- Drag and drop.
- Context menu.
- Contextual zoom.
- Copy/paste.
- Undo/redo.
- Save/restore.
- Validation.
- Prevent cycles.
- Helper lines.
- Touch support.
- Connection events.
- Easy connect.
- Proximity connect.
- Intersections.
- Node collisions.
- Reconnect edge.
- Temporary edges.
- Editable edge.
- Floating edges.
- Edge markers.
- Animated edges.

## 17.4 Layout

- Auto layout.
- Dagre.
- ELK.js.
- Force layout.
- Horizontal layout.
- Dynamic layouting.
- Expand/collapse.
- Node collisions.
- Subflows.
- Parent-child relation.
- Selection grouping.

## 17.5 Whiteboard

- Lasso selection.
- Freehand draw.
- Rectangle.
- Eraser.
- Selection box.
- Canvas annotations.
- Sticky-note-like cards.

## 17.6 Colaboração futura

- Multiplayer.
- Collaborative editing.
- Presence.
- Cursor sharing.
- User avatars.
- Conflict handling.
- Version history.

## 17.7 Performance e produção

- State management.
- Memoization.
- Large graph optimization.
- Testing.
- Accessibility.
- Server-side rendering.
- Devtools.
- Error boundaries.
- Export image.
- Server-side image generation.

---

# 18. Modelo de dados inicial

## 18.1 Entidades principais

```txt
User
Workspace
WorkspaceMember
View
Flow
Node
Edge
NodeTemplate
EdgeTemplate
FlowVersion
Comment
Notification
Plan
Subscription
AuditLog
```

## 18.2 User

Representa o usuário.

Campos sugeridos:

```txt
id
name
email
password_hash
created_at
updated_at
last_login_at
```

## 18.3 Workspace

Representa o espaço de trabalho.

Campos sugeridos:

```txt
id
name
slug
owner_user_id
plan_id
created_at
updated_at
```

## 18.4 WorkspaceMember

Relaciona usuários a workspaces.

Campos sugeridos:

```txt
id
workspace_id
user_id
role
created_at
```

## 18.5 View

Representa uma visualização criada pelo usuário.

Campos sugeridos:

```txt
id
workspace_id
name
description
type
created_by
is_archived
created_at
updated_at
```

## 18.6 Flow

Representa o canvas de uma visualização ou de um card interno.

Campos sugeridos:

```txt
id
view_id
parent_node_id
name
level
flow_json
created_at
updated_at
```

## 18.7 Node

Representa um card.

Campos sugeridos:

```txt
id
flow_id
type
title
description
position_x
position_y
width
height
color
shape
visible_fields
data_json
has_inner_flow
inner_flow_id
status
created_at
updated_at
```

## 18.8 Edge

Representa uma conexão.

Campos sugeridos:

```txt
id
flow_id
source_node_id
target_node_id
source_handle
target_handle
type
label
color
animated
active
condition_json
data_json
created_at
updated_at
```

## 18.9 FlowVersion

Representa versões do fluxo.

Campos sugeridos:

```txt
id
flow_id
version_number
snapshot_json
created_by
created_at
```

## 18.10 Subscription

Representa assinatura.

Campos sugeridos:

```txt
id
workspace_id
plan_id
provider
provider_customer_id
provider_subscription_id
status
current_period_start
current_period_end
created_at
updated_at
```

---

# 19. Requisitos funcionais

## RF01 — Login

O usuário deve conseguir acessar o app com e-mail e senha.

## RF02 — Logout

O usuário deve conseguir sair da sessão.

## RF03 — Criar visualização

O usuário deve conseguir criar uma nova visualização.

## RF04 — Listar visualizações

O botão “Ver tudo” deve abrir a lista de visualizações.

## RF05 — Abrir visualização

O usuário deve conseguir abrir uma visualização salva.

## RF06 — Criar card

O usuário deve conseguir criar cards no canvas.

## RF07 — Mover card

O usuário deve conseguir arrastar cards livremente.

## RF08 — Redimensionar card

O usuário deve conseguir alterar tamanho do card.

## RF09 — Editar título do card

O usuário deve conseguir alterar o título do card.

## RF10 — Editar cor do card

O usuário deve conseguir alterar a cor do card.

## RF11 — Editar forma do card

O usuário deve conseguir escolher forma visual do card.

## RF12 — Escolher campos visíveis

O usuário deve conseguir escolher quais elementos aparecem no card.

## RF13 — Criar conexão manual

O usuário deve conseguir conectar dois cards manualmente.

## RF14 — Criar conexão por sobreposição

Ao arrastar um card sobre outro, o sistema deve criar ou sugerir conexão.

## RF15 — Editar conexão

O usuário deve conseguir editar propriedades da conexão.

## RF16 — Sinalizar conexão ativa

O sistema deve indicar visualmente quando uma conexão está ativa.

## RF17 — Salvar fluxo

O sistema deve persistir o estado do canvas.

## RF18 — Reabrir fluxo salvo

O sistema deve restaurar uma visualização salva.

## RF19 — Usar template genérico

O usuário deve conseguir iniciar a partir de um template genérico.

## RF20 — Exibir animação inicial

Quando não houver visualização aberta, o app deve exibir animação central com fluxos demonstrativos.

## RF21 — Abrir configurações

O usuário deve conseguir abrir configurações básicas.

## RF22 — Ver notificações

O usuário deve conseguir abrir área de notificações, ainda que inicialmente simples.

## RF23 — Exportar imagem simples

O usuário deve conseguir exportar o fluxo como imagem em versão inicial ou logo após MVP.

## RF24 — Criar fluxo interno

Em fase Pro, o usuário deve conseguir abrir um fluxo dentro de um card.

---

# 20. Requisitos não funcionais

## RNF01 — Performance

O canvas deve manter boa performance com múltiplos cards.

## RNF02 — Responsividade

Prioridade para desktop, com adaptação mínima para telas menores.

## RNF03 — Segurança

Autenticação obrigatória para acessar a área logada.

## RNF04 — Multi-tenant futuro

A arquitetura deve ser preparada para múltiplos workspaces.

## RNF05 — Persistência confiável

O fluxo salvo deve ser restaurado corretamente.

## RNF06 — Escalabilidade

O modelo deve permitir evoluir para Pro e Business sem reescrever o produto.

## RNF07 — Baixo atrito

O usuário deve conseguir criar o primeiro fluxo rapidamente.

## RNF08 — Clareza visual

A interface deve evitar excesso de botões e ruído.

## RNF09 — Extensibilidade

O produto deve aceitar novos tipos de cards, conexões, templates e integrações.

## RNF10 — Auditoria futura

A arquitetura deve permitir guardar histórico de alterações no futuro.

---

# 21. MVP recomendado

O MVP deve provar a tese central:

> Usuários conseguem criar, editar, conectar, salvar e reutilizar fluxos visuais úteis.

## 21.1 Entra no MVP

1. Login simples.
2. Tela principal com logo.
3. Botão “Ver tudo”.
4. Botão “Nova visualização”.
5. Ícone de configuração.
6. Ícone de notificação.
7. Canvas com React Flow.
8. Empty state animado.
9. Criar visualização.
10. Listar visualizações.
11. Abrir visualização.
12. Criar card.
13. Mover card.
14. Redimensionar card.
15. Editar título.
16. Editar cor.
17. Editar forma básica.
18. Escolher campos visíveis.
19. Criar conexão manual.
20. Criar conexão por proximidade/sobreposição.
21. Editar cor da conexão.
22. Sinalizar conexão ativa.
23. Salvar visualização.
24. Reabrir visualização.
25. Template genérico inicial.
26. Background.
27. Controls.
28. MiniMap.
29. Painel lateral de propriedades.

---

# 22. O que fica fora do MVP

Não entra no MVP:

1. Colaboração em tempo real.
2. Multiplayer.
3. Integrações externas.
4. Gatilhos.
5. API pública.
6. Webhooks.
7. CRM-like behavior.
8. Dados externos.
9. Checkout completo.
10. Permissões avançadas.
11. Workspaces corporativos complexos.
12. Automação real.
13. SSO.
14. Marketplace de templates.
15. Comentários.
16. Auditoria.
17. Relatórios avançados.
18. Mobile completo.
19. Fluxo interno obrigatório.
20. Billing complexo.

---

# 23. Planos comerciais

## 23.1 Plano FFA — Free-for-All

### Objetivo

Aquisição, validação e uso livre.

### Público

- usuário individual;
- curiosos;
- early adopters;
- profissionais testando o produto;
- pequenos times em avaliação.

### Funcionalidades

- criar visualizações;
- criar cards;
- mover cards;
- personalizar título, cor, forma e tamanho;
- conectar cards;
- salvar fluxos;
- usar template genérico;
- exportar imagem simples;
- limite de visualizações;
- limite de cards por visualização;
- sem colaboração;
- sem integrações;
- sem automações;
- sem permissões avançadas.

### Métrica principal

```txt
Usuários criando e salvando visualizações reais.
```

---

## 23.2 Plano Pro

### Objetivo

Monetização individual/profissional.

### Público

- consultores;
- freelancers;
- analistas;
- criadores;
- gestores;
- profissionais que usam Redscale de forma recorrente.

### Funcionalidades

- tudo do FFA;
- mais visualizações;
- mais cards;
- subfluxos;
- fluxo dentro de card;
- histórico de versões;
- templates personalizados;
- exportação avançada;
- duplicação de visualizações;
- organização por pastas;
- organização por tags;
- propriedades avançadas dos cards;
- conexões condicionais;
- salvamento automático robusto.

### Métrica principal

```txt
Usuários usando Redscale como ferramenta recorrente de trabalho.
```

---

## 23.3 Plano Business

### Objetivo

Times e empresas.

### Público

- PMEs;
- consultorias;
- agências;
- times operacionais;
- times comerciais;
- empresas que precisam mapear e operar processos.

### Funcionalidades

- tudo do Pro;
- múltiplos usuários;
- workspaces;
- permissões;
- colaboração futura;
- templates privados;
- auditoria;
- integrações;
- gatilhos;
- API;
- webhooks;
- governança;
- relatórios de uso;
- suporte prioritário.

### Métrica principal

```txt
Times usando Redscale como sistema visual de processos.
```

---

# 24. Checkout e monetização

## 24.1 Decisão inicial

O checkout inicial será apenas com cartão de crédito.

## 24.2 Requisitos iniciais

- assinatura mensal;
- pagamento por cartão;
- upgrade de FFA para Pro;
- upgrade de Pro para Business;
- cancelamento;
- tela simples de billing;
- e-mail de confirmação;
- recibo ou comprovante.

## 24.3 Meios não necessários no início

Não precisa começar com:

- Pix;
- boleto;
- cobrança manual;
- invoice;
- transferência;
- múltiplos métodos de pagamento.

## 24.4 Provedores possíveis

Para Brasil:

- Asaas;
- Pagar.me;
- Mercado Pago;
- Stripe, se houver ambição internacional ou arquitetura global.

## 24.5 Recomendação

Começar com um provedor que simplifique assinatura com cartão e reduza esforço operacional.

---

# 25. Roadmap por fases

## 25.1 Fase 1 — Start

Objetivo:

```txt
Validar tese, público e caso de uso.
```

Entregáveis:

- briefing;
- proposta de valor;
- personas;
- casos de uso;
- wireframe;
- landing page;
- lista de interessados;
- protótipo navegável.

## 25.2 Fase 2 — Build

Objetivo:

```txt
Construir MVP funcional.
```

Entregáveis:

- app em `app.redscale.company`;
- login;
- tela principal;
- editor React Flow;
- cards;
- conexões;
- salvamento;
- listagem;
- template genérico;
- deploy.

## 25.3 Fase 3 — FFA

Objetivo:

```txt
Lançar versão aberta para aquisição e aprendizado.
```

Entregáveis:

- plano gratuito;
- onboarding simples;
- limites de uso;
- feedback loop;
- analytics;
- canal de suporte inicial;
- melhoria do editor.

## 25.4 Fase 4 — Pro

Objetivo:

```txt
Monetizar usuários profissionais.
```

Entregáveis:

- checkout com cartão;
- assinatura Pro;
- subfluxos;
- templates customizados;
- exportação avançada;
- histórico de versões;
- propriedades avançadas.

## 25.5 Fase 5 — Business

Objetivo:

```txt
Atender times e empresas.
```

Entregáveis:

- workspaces avançados;
- múltiplos membros;
- permissões;
- auditoria;
- templates privados;
- colaboração;
- integrações;
- API;
- webhooks;
- relatórios.

---

# 26. Stack técnica sugerida

## 26.1 Frontend

Sugestão:

```txt
Next.js
React
TypeScript
@xyflow/react
Tailwind CSS
shadcn/ui
Zustand
TanStack Query
Framer Motion
```

## 26.2 Backend

Opções:

```txt
Next.js API Routes
NestJS
FastAPI
```

Para um SaaS moderno em TypeScript, a opção mais coesa é:

```txt
Next.js + API routes ou Next.js + backend separado em NestJS
```

## 26.3 Banco de dados

Sugestão:

```txt
PostgreSQL
```

ORM:

```txt
Prisma
```

## 26.4 Autenticação

Opções:

```txt
Auth.js
Clerk
Supabase Auth
Implementação própria com cuidado
```

## 26.5 Billing

Opções:

```txt
Asaas
Pagar.me
Mercado Pago
Stripe
```

## 26.6 Deploy

Opções:

```txt
Vercel
Railway
Render
Fly.io
AWS
GCP
VPS
```

Sugestão inicial:

```txt
Vercel para frontend
Neon/Supabase/Railway para PostgreSQL
Backend no mesmo Next.js ou serviço separado
```

## 26.7 Bibliotecas auxiliares

- `@xyflow/react`;
- `zod`;
- `react-hook-form`;
- `zustand`;
- `@tanstack/react-query`;
- `lucide-react`;
- `framer-motion`;
- `clsx`;
- `tailwind-merge`;
- `date-fns`.

---

# 27. Arquitetura lógica

## 27.1 Camadas

```txt
UI Layer
    ↓
Canvas Layer
    ↓
State Layer
    ↓
Persistence Layer
    ↓
Workspace/Auth Layer
    ↓
Billing Layer
    ↓
Automation/Integration Layer futura
```

## 27.2 Separação conceitual

### UI Layer

Responsável por:

- botões;
- menus;
- painéis;
- header;
- modais;
- tema.

### Canvas Layer

Responsável por:

- React Flow;
- cards;
- conexões;
- zoom;
- pan;
- seleção;
- drag.

### State Layer

Responsável por:

- estado local dos nodes;
- estado local das edges;
- seleção atual;
- histórico local;
- painel de propriedades.

### Persistence Layer

Responsável por:

- salvar flow;
- carregar flow;
- versionar;
- listar visualizações.

### Workspace/Auth Layer

Responsável por:

- login;
- sessão;
- workspace;
- usuário;
- permissões futuras.

### Billing Layer

Responsável por:

- plano;
- assinatura;
- limites;
- checkout;
- status de pagamento.

### Automation/Integration Layer

Futura camada para:

- gatilhos;
- webhooks;
- API;
- integrações;
- dados externos.

---

# 28. Rotas sugeridas

## 28.1 Rotas públicas

```txt
/
 /login
/forgot-password
/reset-password
/pricing
```

## 28.2 Rotas autenticadas

```txt
/app
/app/views
/app/views/new
/app/views/:viewId
/app/settings
/app/notifications
/app/billing
```

## 28.3 Rotas futuras

```txt
/app/workspaces/:workspaceId
/app/workspaces/:workspaceId/views/:viewId
/app/workspaces/:workspaceId/templates
/app/workspaces/:workspaceId/members
/app/workspaces/:workspaceId/integrations
```

---

# 29. Métricas de sucesso

## 29.1 Métricas de produto

- tempo até criar primeira visualização;
- número de visualizações criadas;
- número médio de cards por visualização;
- número médio de conexões por visualização;
- taxa de salvamento;
- taxa de retorno semanal;
- taxa de uso de templates;
- taxa de exportação;
- tempo médio em canvas;
- quantidade de fluxos reabertos.

## 29.2 Métricas de ativação

- cadastro concluído;
- primeira visualização criada;
- primeiro card criado;
- primeira conexão criada;
- primeiro fluxo salvo;
- retorno no dia seguinte;
- retorno em sete dias.

## 29.3 Métricas comerciais

- visitante para cadastro;
- cadastro para primeiro fluxo;
- FFA para Pro;
- Pro para Business;
- churn;
- MRR;
- ARR;
- LTV;
- CAC;
- ticket médio.

## 29.4 Métrica norte

Sugestão de North Star Metric:

```txt
Número de visualizações úteis salvas por usuários ativos.
```

Versão mais específica:

```txt
Fluxos salvos com pelo menos 5 cards e 4 conexões.
```

---

# 30. Posicionamento e mensagens comerciais

## 30.1 Frase curta

> Redscale é um whiteboard inteligente para criar fluxos visuais dinâmicos.

## 30.2 Frase comercial

> Crie, conecte e organize processos, ideias e sistemas de trabalho em uma tela visual simples, flexível e inteligente.

## 30.3 Frase estratégica

> Redscale transforma raciocínios, processos e operações em fluxos visuais editáveis, conectados e evolutivos.

## 30.4 Frase SaaS

> Um canvas visual para construir sistemas de trabalho sem começar por planilhas, documentos ou ferramentas rígidas.

## 30.5 Frase para landing page

> Construa qualquer processo visualmente — de ideias simples a sistemas operacionais completos.

## 30.6 Evitar no início

Evitar posicionar como:

- CRM visual;
- CRM inteligente;
- automação de processos;
- BPM corporativo;
- ferramenta enterprise complexa.

## 30.7 Usar no início

Usar:

- whiteboard inteligente;
- construtor visual de fluxos;
- canvas para processos inteligentes;
- ferramenta visual para estruturar sistemas;
- app para mapear, conectar e evoluir processos.

---

# 31. Riscos e guardrails

## 31.1 Risco: produto amplo demais

O Redscale pode parecer genérico se tentar atender muitos casos logo no início.

Guardrail:

```txt
Foco inicial em whiteboard inteligente com cards conectados.
```

## 31.2 Risco: virar Miro genérico

Se o produto for apenas desenho livre, pode competir com ferramentas maduras.

Guardrail:

```txt
Construir diferenciação com propriedades, conexões, subfluxos e worktree.
```

## 31.3 Risco: complexidade técnica cedo demais

Colaboração, automação e integrações podem atrasar o MVP.

Guardrail:

```txt
Não incluir colaboração nem integrações no MVP.
```

## 31.4 Risco: posicionamento limitado como CRM

CRM pode reduzir percepção de amplitude.

Guardrail:

```txt
Não usar CRM no marketing inicial.
```

## 31.5 Risco: baixa retenção no FFA

Usuários podem testar e não voltar.

Guardrail:

```txt
Criar templates, exemplos e onboarding que levem rapidamente ao primeiro fluxo salvo.
```

## 31.6 Risco: canvas confuso

Muitas opções podem deixar a UI pesada.

Guardrail:

```txt
Começar com poucos controles e painel de propriedades contextual.
```

---

# 32. Backlog inicial organizado

## 32.1 Fundação

- Criar projeto Next.js.
- Configurar TypeScript.
- Configurar Tailwind.
- Instalar `@xyflow/react`.
- Configurar banco PostgreSQL.
- Configurar Prisma.
- Criar autenticação.
- Criar layout base.

## 32.2 Autenticação

- Tela de login.
- Cadastro futuro.
- Sessão.
- Logout.
- Proteção de rotas.

## 32.3 Visualizações

- Criar tabela de visualizações.
- Criar visualização.
- Listar visualizações.
- Abrir visualização.
- Renomear visualização.
- Arquivar visualização futuramente.

## 32.4 Canvas

- Renderizar React Flow.
- Adicionar Background.
- Adicionar Controls.
- Adicionar MiniMap.
- Criar nodes.
- Criar edges.
- Salvar nodes e edges.
- Restaurar nodes e edges.

## 32.5 Cards

- Criar card.
- Mover card.
- Redimensionar card.
- Editar título.
- Editar cor.
- Editar forma.
- Escolher campos visíveis.
- Duplicar card futuramente.

## 32.6 Conexões

- Criar conexão manual.
- Editar cor da conexão.
- Definir conexão ativa.
- Criar label.
- Criar conexão por proximidade/sobreposição.
- Remover conexão.
- Recriar conexão.

## 32.7 UI

- Header.
- Botão Ver tudo.
- Botão Nova visualização.
- Ícone Configuração.
- Ícone Notificação.
- Painel lateral.
- Menu contextual.
- Empty state animado.

## 32.8 Templates

- Criar template genérico.
- Aplicar template.
- Salvar visualização a partir de template.

## 32.9 FFA

- Criar limites de uso.
- Exibir plano atual.
- Preparar upgrade futuro.
- Coletar métricas básicas.

## 32.10 Pro futuro

- Subfluxos.
- Flow dentro de card.
- Versionamento.
- Templates customizados.
- Exportação avançada.
- Pastas/tags.

## 32.11 Business futuro

- Workspaces.
- Membros.
- Permissões.
- Templates privados.
- Auditoria.
- Colaboração.
- Integrações.
- API.
- Webhooks.

---

# 33. Critérios de aceite do MVP

O MVP pode ser considerado funcional quando:

## 33.1 Login

- Usuário consegue acessar o app.
- Usuário consegue sair do app.

## 33.2 Visualização

- Usuário consegue criar nova visualização.
- Usuário consegue listar visualizações.
- Usuário consegue abrir uma visualização existente.

## 33.3 Canvas

- Canvas carrega corretamente.
- Background aparece.
- Controls aparecem.
- MiniMap aparece.

## 33.4 Cards

- Usuário consegue criar card.
- Usuário consegue mover card.
- Usuário consegue editar título.
- Usuário consegue editar cor.
- Usuário consegue alterar forma.
- Usuário consegue redimensionar.

## 33.5 Conexões

- Usuário consegue conectar dois cards manualmente.
- Usuário consegue criar conexão por sobreposição/proximidade.
- Conexão aparece visualmente.
- Conexão pode ter cor.
- Conexão pode ser marcada como ativa.

## 33.6 Persistência

- Usuário consegue salvar fluxo.
- Usuário consegue reabrir fluxo salvo.
- Cards mantêm posição.
- Conexões são restauradas.
- Propriedades visuais são mantidas.

## 33.7 Template

- Usuário consegue iniciar com template genérico.
- Template carrega cards e conexões iniciais.

## 33.8 Experiência

- Usuário entende o que fazer ao entrar.
- Empty state orienta a criação.
- Interface não exige treinamento complexo.

---

# 34. Próximos passos recomendados

## 34.1 Produto

1. Definir wireframe da tela de login.
2. Definir wireframe da tela principal.
3. Definir comportamento do empty state animado.
4. Definir propriedades mínimas dos cards.
5. Definir propriedades mínimas das conexões.
6. Definir limites do plano FFA.
7. Definir o template genérico inicial.

## 34.2 Técnico

1. Criar repositório.
2. Escolher stack final.
3. Configurar app base.
4. Implementar login.
5. Implementar canvas.
6. Implementar criação de nodes.
7. Implementar criação de edges.
8. Implementar salvamento.
9. Implementar listagem de visualizações.
10. Implementar deploy em ambiente inicial.

## 34.3 Comercial

1. Criar landing page.
2. Criar página de espera ou acesso FFA.
3. Definir mensagem principal.
4. Definir primeiros exemplos de uso.
5. Criar onboarding simples.
6. Preparar coleta de feedback.
7. Preparar analytics.

## 34.4 Validação

Primeira validação deve responder:

```txt
Usuários conseguem criar fluxos úteis sem instrução complexa?
```

Segunda validação:

```txt
Usuários voltam para editar ou consultar fluxos criados?
```

Terceira validação:

```txt
Usuários pagariam por subfluxos, exportação avançada, templates ou uso profissional?
```

---

# 35. Referências

## 35.1 React Flow

Site oficial:

```txt
https://reactflow.dev/
```

Documentação Learn:

```txt
https://reactflow.dev/learn
```

Conceitos principais:

```txt
https://reactflow.dev/learn/concepts/building-a-flow
```

Interatividade:

```txt
https://reactflow.dev/learn/concepts/adding-interactivity
```

Custom nodes:

```txt
https://reactflow.dev/learn/customization/custom-nodes
```

Custom edges:

```txt
https://reactflow.dev/learn/customization/custom-edges
```

Handles:

```txt
https://reactflow.dev/learn/customization/handles
```

Subflows:

```txt
https://reactflow.dev/learn/layouting/sub-flows
```

## 35.2 Cofounder

How-to:

```txt
https://cofounder.co/how-to
```

Estrutura usada como referência estratégica:

```txt
Start
Build
Sell
Scale
```

---

# Apêndice A — Glossário interno

## Visualização

Canvas principal salvo pelo usuário.

## Card

Elemento visual movível dentro do canvas.

## Conexão

Linha/edge que conecta dois cards.

## Flow

Estrutura técnica que contém cards e conexões.

## Subfluxo

Fluxo interno aberto dentro de um card.

## Worktree

Árvore de fluxos e subfluxos.

## FFA

Free-for-All. Plano inicial gratuito, aberto e focado em aquisição.

## Pro

Plano pago para usuários profissionais.

## Business

Plano pago para empresas e times.

---

# Apêndice B — Regra estratégica final

O Redscale deve evitar virar cedo demais:

- CRM;
- Trello;
- Miro genérico;
- Notion visual;
- ferramenta de automação;
- BPM corporativo;
- ferramenta enterprise pesada.

A primeira versão deve ser:

> Uma tela visual onde qualquer pessoa consegue criar fluxos inteligentes com cards conectados.

A profundidade vem depois, por camadas.

---

# Apêndice C — Frase de direção

> Redscale começa como whiteboard inteligente e evolui para uma plataforma visual de processos, sistemas e operações.
