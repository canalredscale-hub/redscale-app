import type { Edge, Node, Viewport } from "@xyflow/react";
import { MarkerType } from "@xyflow/react";

import { DEFAULT_VIEWPORT } from "@/lib/constants";

export type SignalNodeData = {
  title: string;
  note: string;
  hue: "ember" | "teal" | "gold" | "slate";
};

export function getGenericTemplate() {
  const nodes: Node<SignalNodeData>[] = [
    {
      id: "n-intake",
      type: "signal",
      position: { x: 40, y: 120 },
      style: { width: 244, height: 138 },
      data: {
        title: "Intake de demanda",
        note: "Captura objetivo, contexto e data de resposta para a célula de trabalho.",
        hue: "ember",
      },
    },
    {
      id: "n-context",
      type: "signal",
      position: { x: 360, y: 60 },
      style: { width: 250, height: 160 },
      data: {
        title: "Mapa de contexto",
        note: "Organiza restrições, usuários envolvidos, dependências e hipótese de valor.",
        hue: "gold",
      },
    },
    {
      id: "n-flow",
      type: "signal",
      position: { x: 700, y: 120 },
      style: { width: 260, height: 148 },
      data: {
        title: "Fluxo operacional",
        note: "Sequência das etapas visuais, conexões e transições críticas do processo.",
        hue: "teal",
      },
    },
    {
      id: "n-proof",
      type: "signal",
      position: { x: 370, y: 310 },
      style: { width: 240, height: 146 },
      data: {
        title: "Prova do MVP",
        note: "Define o menor teste fim a fim: criar, conectar, salvar e reabrir o fluxo.",
        hue: "slate",
      },
    },
    {
      id: "n-launch",
      type: "signal",
      position: { x: 710, y: 330 },
      style: { width: 254, height: 150 },
      data: {
        title: "Go-live guiado",
        note: "Checklist operacional, limitações conhecidas e próximos passos do produto.",
        hue: "ember",
      },
    },
  ];

  const edges: Edge[] = [
    {
      id: "e-intake-context",
      source: "n-intake",
      target: "n-context",
      type: "smoothstep",
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: "e-context-flow",
      source: "n-context",
      target: "n-flow",
      type: "smoothstep",
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: "e-context-proof",
      source: "n-context",
      target: "n-proof",
      type: "smoothstep",
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: "e-proof-launch",
      source: "n-proof",
      target: "n-launch",
      type: "smoothstep",
      markerEnd: { type: MarkerType.ArrowClosed },
    },
    {
      id: "e-flow-launch",
      source: "n-flow",
      target: "n-launch",
      type: "smoothstep",
      markerEnd: { type: MarkerType.ArrowClosed },
    },
  ];

  const viewport: Viewport = DEFAULT_VIEWPORT;

  return { nodes, edges, viewport };
}

export function getBlankFlow() {
  const nodes: Node<SignalNodeData>[] = [
    {
      id: "n-start",
      type: "signal",
      position: { x: 80, y: 140 },
      style: { width: 244, height: 142 },
      data: {
        title: "Primeiro card",
        note: "Use este espaço para iniciar o fluxo com contexto, ação ou decisão.",
        hue: "ember",
      },
    },
  ];

  return {
    nodes,
    edges: [] as Edge[],
    viewport: DEFAULT_VIEWPORT,
  };
}
