import { randomUUID } from "node:crypto";
import type { Edge, Node, Viewport } from "@xyflow/react";

import { DEFAULT_VIEWPORT } from "@/lib/constants";
import { getBlankFlow, getGenericTemplate, type SignalNodeData } from "@/lib/demo-data";
import { readStore, writeStore, type StoreVisualization } from "@/lib/store";

export type ViewSnapshot = {
  nodes: Node<SignalNodeData>[];
  edges: Edge[];
  viewport: Viewport;
};

export type ViewCard = {
  id: string;
  title: string;
  summary: string;
  status: string;
  updatedAt: string;
  nodeCount: number;
  edgeCount: number;
};

export type ViewDetails = ViewCard & {
  theme: string;
  nodes: Node<SignalNodeData>[];
  edges: Edge[];
  viewport: Viewport;
};

export function hydrateViewRecord(record: StoreVisualization): ViewDetails {
  return {
    id: record.id,
    title: record.title,
    summary: record.summary,
    status: record.status,
    theme: record.theme,
    updatedAt: record.updatedAt,
    nodeCount: record.nodes.length,
    edgeCount: record.edges.length,
    nodes: record.nodes,
    edges: record.edges,
    viewport: record.viewport ?? DEFAULT_VIEWPORT,
  };
}

export async function getWorkspaceViews(workspaceId: string) {
  const store = await readStore();
  const records = store.visualizations
    .filter((record) => record.workspaceId === workspaceId)
    .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));

  return records.map((record) => hydrateViewRecord(record));
}

export async function getWorkspaceView(workspaceId: string, viewId: string) {
  const store = await readStore();
  const record = store.visualizations.find((item) => item.id === viewId && item.workspaceId === workspaceId);

  return record ? hydrateViewRecord(record) : null;
}

export async function createVisualization({
  workspaceId,
  ownerId,
  mode,
}: {
  workspaceId: string;
  ownerId: string;
  mode: "blank" | "template";
}) {
  const snapshot = mode === "template" ? getGenericTemplate() : getBlankFlow();
  const store = await readStore();
  const count = store.visualizations.filter((item) => item.workspaceId === workspaceId).length;
  const title = mode === "template" ? `Fluxo guiado ${count + 1}` : `Nova visualização ${count + 1}`;
  const summary =
    mode === "template"
      ? "Modelo base com 5 cards e 5 conexões para acelerar o primeiro mapeamento."
      : "Estrutura em branco para desenhar o fluxo do zero.";
  const now = new Date().toISOString();

  const created: StoreVisualization = {
    id: randomUUID(),
    workspaceId,
    ownerId,
    title,
    summary,
    theme: mode === "template" ? "ember" : "slate",
    status: "draft",
    nodes: snapshot.nodes,
    edges: snapshot.edges,
    viewport: snapshot.viewport,
    createdAt: now,
    updatedAt: now,
  };

  store.visualizations.unshift(created);
  await writeStore(store);
  return created;
}

export async function updateVisualization({
  workspaceId,
  ownerId,
  viewId,
  title,
  summary,
  status,
  theme,
  snapshot,
}: {
  workspaceId: string;
  ownerId: string;
  viewId: string;
  title: string;
  summary: string;
  status: string;
  theme: string;
  snapshot: ViewSnapshot;
}) {
  const store = await readStore();
  const target = store.visualizations.find((item) => item.id === viewId && item.workspaceId === workspaceId);

  if (!target) {
    throw new Error("View não encontrada");
  }

  target.ownerId = ownerId;
  target.title = title;
  target.summary = summary;
  target.status = status;
  target.theme = theme;
  target.nodes = snapshot.nodes;
  target.edges = snapshot.edges;
  target.viewport = snapshot.viewport;
  target.updatedAt = new Date().toISOString();

  await writeStore(store);
  return target;
}

export async function getDashboardSnapshot(workspaceId: string, userId: string) {
  const store = await readStore();
  const views = store.visualizations
    .filter((item) => item.workspaceId === workspaceId)
    .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))
    .slice(0, 3);
  const templates = store.templates.filter((item) => item.workspaceId === workspaceId || item.workspaceId === null).length;
  const unreadNotifications = store.notifications.filter((item) => item.userId === userId && item.readAt === null).length;
  const membershipCount = store.memberships.filter((item) => item.workspaceId === workspaceId).length;
  const hydrated = views.map((view) => hydrateViewRecord(view));
  const nodeCount = hydrated.reduce((total, view) => total + view.nodeCount, 0);

  return {
    totalViews: hydrated.length,
    templates,
    unreadNotifications,
    members: membershipCount,
    nodeCount,
    recentViews: hydrated,
  };
}

export async function getNotifications(userId: string) {
  const store = await readStore();
  return store.notifications
    .filter((item) => item.userId === userId)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
    .slice(0, 10);
}

export async function getWorkspaceBilling(workspaceId: string) {
  const store = await readStore();
  return store.subscriptions.find((item) => item.workspaceId === workspaceId) ?? null;
}
