"use client";

import { useDeferredValue, useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import {
  addEdge,
  Background,
  BackgroundVariant,
  Controls,
  MarkerType,
  MiniMap,
  Panel,
  ReactFlow,
  type Connection,
  type Edge,
  type Node,
  type NodeTypes,
  type ReactFlowInstance,
  type Viewport,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import { AlertCircle, LayoutGrid, LoaderCircle, Plus, Trash2, WandSparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Pill } from "@/components/ui/pill";
import type { SignalNodeData } from "@/lib/demo-data";
import { getGenericTemplate } from "@/lib/demo-data";
import { cn } from "@/lib/utils";
import { logEvent } from "@/lib/logger";
import { SignalNode } from "@/components/editor/signal-node";

type EditorView = {
  id: string;
  title: string;
  summary: string;
  theme: string;
  status: string;
  updatedAt: string;
  nodes: Node<SignalNodeData>[];
  edges: Edge[];
  viewport: Viewport;
};

const nodeTypes: NodeTypes = {
  signal: SignalNode,
};

const hueSequence: SignalNodeData["hue"][] = ["ember", "teal", "gold", "slate"];

function makeNode(index: number): Node<SignalNodeData> {
  const hue = hueSequence[index % hueSequence.length];

  return {
    id: `node-${crypto.randomUUID()}`,
    type: "signal",
    position: { x: 90 + (index % 3) * 90, y: 80 + index * 24 },
    style: { width: 244, height: 138 },
    data: {
      title: `Novo card ${index + 1}`,
      note: "Contextualize uma etapa, decisão ou artefato do fluxo.",
      hue,
    },
  };
}

export function RedscaleEditor({
  initialView,
  workspaceName,
}: {
  initialView: EditorView;
  workspaceName: string;
}) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialView.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialView.edges);
  const [viewTitle, setViewTitle] = useState(initialView.title);
  const [viewSummary, setViewSummary] = useState(initialView.summary);
  const [viewTheme, setViewTheme] = useState(initialView.theme);
  const [status, setStatus] = useState<"saved" | "saving" | "error">("saved");
  const [viewport, setViewport] = useState(initialView.viewport);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(initialView.nodes[0]?.id ?? null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(initialView.updatedAt);
  const flowRef = useRef<ReactFlowInstance<Node<SignalNodeData>, Edge> | null>(null);
  const mountedRef = useRef(false);
  const lastSerializedRef = useRef(
    JSON.stringify({
      title: initialView.title,
      summary: initialView.summary,
      theme: initialView.theme,
      nodes: initialView.nodes,
      edges: initialView.edges,
      viewport: initialView.viewport,
    }),
  );

  const deferredNodes = useDeferredValue(nodes);
  const deferredEdges = useDeferredValue(edges);
  const selectedNode = useMemo(() => nodes.find((node) => node.id === selectedNodeId) ?? null, [nodes, selectedNodeId]);

  const persistView = useEffectEvent(async (payload: {
    title: string;
    summary: string;
    theme: string;
    status: string;
    nodes: Node<SignalNodeData>[];
    edges: Edge[];
    viewport: Viewport;
  }) => {
    setStatus("saving");

    try {
      const response = await fetch(`/api/views/${initialView.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Falha ao salvar");
      }

      const data = (await response.json()) as { updatedAt: string };
      setStatus("saved");
      setLastSavedAt(data.updatedAt);
    } catch (error) {
      setStatus("error");
      logEvent("view.save.error", { viewId: initialView.id, error: String(error) }, "error");
    }
  });

  useEffect(() => {
    mountedRef.current = true;
  }, []);

  useEffect(() => {
    if (!mountedRef.current) {
      return;
    }

    const snapshot = {
      title: viewTitle,
      summary: viewSummary,
      theme: viewTheme,
      status: deferredNodes.length >= 5 && deferredEdges.length >= 4 ? "active" : "draft",
      nodes,
      edges,
      viewport,
    };

    const serialized = JSON.stringify(snapshot);

    if (serialized === lastSerializedRef.current) {
      return;
    }

    const timer = window.setTimeout(() => {
      lastSerializedRef.current = serialized;
      void persistView(snapshot);
    }, 900);

    return () => window.clearTimeout(timer);
  }, [deferredEdges.length, deferredNodes.length, edges, nodes, viewSummary, viewTheme, viewTitle, viewport]);

  function updateSelectedNode(updater: (node: Node<SignalNodeData>) => Node<SignalNodeData>) {
    if (!selectedNodeId) {
      return;
    }

    setNodes((current) =>
      current.map((node) => {
        if (node.id !== selectedNodeId) {
          return node;
        }

        return updater(node);
      }),
    );
  }

  function addNode() {
    setNodes((current) => [...current, makeNode(current.length)]);
  }

  function removeSelectedNode() {
    if (!selectedNodeId) {
      return;
    }

    setNodes((current) => current.filter((node) => node.id !== selectedNodeId));
    setEdges((current) => current.filter((edge) => edge.source !== selectedNodeId && edge.target !== selectedNodeId));
    setSelectedNodeId(null);
  }

  function applyTemplate() {
    const template = getGenericTemplate();
    setNodes(template.nodes);
    setEdges(template.edges);
    setViewport(template.viewport);
    flowRef.current?.setViewport(template.viewport);
    setViewTheme("ember");
  }

  function connectNodes(connection: Connection) {
    setEdges((current) =>
      addEdge(
        {
          ...connection,
          type: "smoothstep",
          markerEnd: { type: MarkerType.ArrowClosed },
        },
        current,
      ),
    );
  }

  function connectByProximity(node: Node<SignalNodeData>) {
    const overlap = flowRef.current?.getIntersectingNodes(node).find((candidate) => candidate.id !== node.id);

    if (!overlap) {
      return;
    }

    setEdges((current) => {
      const alreadyLinked = current.some((edge) => edge.source === node.id && edge.target === overlap.id);

      if (alreadyLinked) {
        return current;
      }

      return addEdge(
        {
          id: `edge-${node.id}-${overlap.id}`,
          source: node.id,
          target: overlap.id,
          type: "smoothstep",
          markerEnd: { type: MarkerType.ArrowClosed },
        },
        current,
      );
    });
  }

  return (
    <div className="grid min-h-[calc(100vh-5rem)] gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="panel-surface grid-veil relative overflow-hidden rounded-[30px] p-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <Pill>{workspaceName}</Pill>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Input className="w-[min(420px,100%)] bg-white" value={viewTitle} onChange={(event) => setViewTitle(event.target.value)} />
              <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
                {status === "saving" ? <LoaderCircle className="size-4 animate-spin" /> : null}
                {status === "error" ? <AlertCircle className="size-4 text-[var(--danger)]" /> : null}
                <span>
                  {status === "saved" && lastSavedAt
                    ? `Salvo ${new Date(lastSavedAt).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`
                    : status === "saving"
                      ? "Salvando alterações..."
                      : "Falha no último save"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" onClick={applyTemplate}>
              <WandSparkles className="mr-2 size-4" />
              Aplicar template base
            </Button>
            <Button variant="secondary" onClick={addNode}>
              <Plus className="mr-2 size-4" />
              Novo card
            </Button>
          </div>
        </div>

        <div className="h-[calc(100vh-13rem)] min-h-[560px] overflow-hidden rounded-[26px] border border-[var(--border)] bg-[rgba(255,250,244,0.92)]">
          <ReactFlow
            fitView
            defaultViewport={initialView.viewport}
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onInit={(instance) => {
              flowRef.current = instance;
            }}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={connectNodes}
            onMoveEnd={(_, currentViewport) => setViewport(currentViewport)}
            onNodeDragStop={(_, node) => connectByProximity(node as Node<SignalNodeData>)}
            onSelectionChange={({ nodes: selectedNodes }) => {
              setSelectedNodeId(selectedNodes[0]?.id ?? null);
            }}
            defaultEdgeOptions={{
              type: "smoothstep",
              markerEnd: { type: MarkerType.ArrowClosed },
            }}
          >
            <Panel position="top-left">
              <div className="rounded-[20px] border border-[var(--border)] bg-white/92 px-3 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
                Arraste cards para conectar por proximidade
              </div>
            </Panel>
            <Background color="rgba(28, 25, 23, 0.08)" gap={24} variant={BackgroundVariant.Cross} />
            <MiniMap pannable zoomable nodeColor="#cc6c3f" />
            <Controls />
          </ReactFlow>
        </div>
      </section>

      <aside className="panel-surface flex flex-col gap-4 rounded-[30px] p-5">
        <div>
          <Pill>Propriedades</Pill>
          <Textarea
            className="mt-3"
            value={viewSummary}
            onChange={(event) => setViewSummary(event.target.value)}
            placeholder="Descreva o objetivo do fluxo, o critério de sucesso ou a etapa crítica."
          />
        </div>

        <div className="grid grid-cols-3 gap-3 rounded-[24px] bg-[var(--surface-strong)]/60 p-3 text-center">
          <div>
            <p className="font-display text-2xl font-semibold">{deferredNodes.length}</p>
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Cards</p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold">{deferredEdges.length}</p>
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Conexões</p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold">{deferredNodes.length >= 5 && deferredEdges.length >= 4 ? "OK" : "MVP"}</p>
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Meta</p>
          </div>
        </div>

        <div className="rounded-[24px] border border-[var(--border)] p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold">Card selecionado</h3>
            <button
              className={cn(
                "inline-flex size-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:bg-white",
                !selectedNode ? "pointer-events-none opacity-40" : "",
              )}
              onClick={removeSelectedNode}
              type="button"
            >
              <Trash2 className="size-4" />
            </button>
          </div>

          {selectedNode ? (
            <div className="space-y-3">
              <Input
                value={selectedNode.data.title}
                onChange={(event) =>
                  updateSelectedNode((node) => ({
                    ...node,
                    data: { ...node.data, title: event.target.value },
                  }))
                }
              />
              <Textarea
                value={selectedNode.data.note}
                onChange={(event) =>
                  updateSelectedNode((node) => ({
                    ...node,
                    data: { ...node.data, note: event.target.value },
                  }))
                }
              />
              <div className="grid grid-cols-2 gap-2">
                {hueSequence.map((hue) => (
                  <button
                    key={hue}
                    type="button"
                    className={cn(
                      "rounded-[18px] border px-3 py-2 text-xs uppercase tracking-[0.14em] transition",
                      selectedNode.data.hue === hue
                        ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--surface)]"
                        : "border-[var(--border)] bg-white/80 text-[var(--muted)]",
                    )}
                    onClick={() => {
                      updateSelectedNode((node) => ({
                        ...node,
                        data: { ...node.data, hue },
                      }));
                      setViewTheme(hue);
                    }}
                  >
                    {hue}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-xs text-[var(--muted)]">
                  Largura
                  <Input
                    className="mt-2"
                    type="number"
                    min={220}
                    value={Number(selectedNode.style?.width ?? 244)}
                    onChange={(event) =>
                      updateSelectedNode((node) => ({
                        ...node,
                        style: {
                          ...node.style,
                          width: Number(event.target.value),
                        },
                      }))
                    }
                  />
                </label>
                <label className="text-xs text-[var(--muted)]">
                  Altura
                  <Input
                    className="mt-2"
                    type="number"
                    min={126}
                    value={Number(selectedNode.style?.height ?? 138)}
                    onChange={(event) =>
                      updateSelectedNode((node) => ({
                        ...node,
                        style: {
                          ...node.style,
                          height: Number(event.target.value),
                        },
                      }))
                    }
                  />
                </label>
              </div>
            </div>
          ) : (
            <div className="rounded-[20px] bg-[var(--surface-strong)]/50 p-4 text-sm text-[var(--muted)]">
              Selecione um card no canvas para editar título, nota, cor e dimensões.
            </div>
          )}
        </div>

        <div className="rounded-[24px] border border-[var(--border)] bg-white/70 p-4 text-sm text-[var(--muted)]">
          <div className="mb-2 flex items-center gap-2 text-[var(--foreground)]">
            <LayoutGrid className="size-4" />
            <span className="font-semibold">Critério mínimo do blueprint</span>
          </div>
          <p>O fluxo deve provar criação, conexão, salvamento e reabertura. Use pelo menos 5 cards e 4 conexões.</p>
        </div>
      </aside>
    </div>
  );
}
