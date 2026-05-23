import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

import type { Edge, Node, Viewport } from "@xyflow/react";

import type { SignalNodeData } from "@/lib/demo-data";
import { createSeedStore } from "@/lib/store-seed";

export type StoreMembership = {
  id: string;
  userId: string;
  workspaceId: string;
  role: string;
};

export type StoreUser = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
};

export type StoreWorkspace = {
  id: string;
  slug: string;
  name: string;
  description: string;
  plan: string;
  createdAt: string;
  updatedAt: string;
};

export type StoreVisualization = {
  id: string;
  title: string;
  summary: string;
  theme: string;
  status: string;
  viewport: Viewport;
  nodes: Node<SignalNodeData>[];
  edges: Edge[];
  ownerId: string;
  workspaceId: string;
  createdAt: string;
  updatedAt: string;
};

export type StoreTemplate = {
  id: string;
  name: string;
  description: string;
  nodes: Node<SignalNodeData>[];
  edges: Edge[];
  workspaceId: string | null;
  createdAt: string;
  updatedAt: string;
};

export type StoreNotification = {
  id: string;
  title: string;
  body: string;
  kind: string;
  readAt: string | null;
  userId: string | null;
  workspaceId: string | null;
  createdAt: string;
};

export type StoreSubscription = {
  id: string;
  workspaceId: string;
  provider: string;
  plan: string;
  status: string;
  seats: number;
  renewalAt: string | null;
};

export type StoreAuditEvent = {
  id: string;
  actorId: string | null;
  workspaceId: string | null;
  kind: string;
  details: string;
  createdAt: string;
};

export type RedscaleStore = {
  users: StoreUser[];
  workspaces: StoreWorkspace[];
  memberships: StoreMembership[];
  visualizations: StoreVisualization[];
  templates: StoreTemplate[];
  notifications: StoreNotification[];
  subscriptions: StoreSubscription[];
  auditEvents: StoreAuditEvent[];
};

const dataDirectory = path.join(process.cwd(), "data");
const storeFile = path.join(dataDirectory, "redscale-store.json");

export async function ensureStore() {
  try {
    await readFile(storeFile, "utf8");
  } catch {
    const seed = await createSeedStore();
    await mkdir(dataDirectory, { recursive: true });
    await writeFile(storeFile, JSON.stringify(seed, null, 2), "utf8");
  }
}

export async function readStore() {
  await ensureStore();
  const raw = await readFile(storeFile, "utf8");
  return JSON.parse(raw) as RedscaleStore;
}

export async function writeStore(store: RedscaleStore) {
  await mkdir(dataDirectory, { recursive: true });
  await writeFile(storeFile, JSON.stringify(store, null, 2), "utf8");
}

export async function replaceStore(store: RedscaleStore) {
  await writeStore(store);
}

export async function appendAuditEvent(event: Omit<StoreAuditEvent, "id" | "createdAt">) {
  const store = await readStore();
  store.auditEvents.push({
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    ...event,
  });
  await writeStore(store);
}
