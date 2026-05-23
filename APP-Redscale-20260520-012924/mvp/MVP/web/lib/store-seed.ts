import { randomUUID } from "node:crypto";

import { hash } from "bcryptjs";

import { DEMO_CREDENTIALS } from "@/lib/constants";
import { getGenericTemplate } from "@/lib/demo-data";
import type { RedscaleStore } from "@/lib/store";

export async function createSeedStore(): Promise<RedscaleStore> {
  const now = new Date().toISOString();
  const passwordHash = await hash(DEMO_CREDENTIALS.password, 10);
  const userId = randomUUID();
  const studioWorkspaceId = randomUUID();
  const betaWorkspaceId = randomUUID();
  const templateId = randomUUID();
  const viewId = randomUUID();
  const template = getGenericTemplate();

  return {
    users: [
      {
        id: userId,
        email: DEMO_CREDENTIALS.email,
        name: "Equipe Redscale Demo",
        passwordHash,
        createdAt: now,
        updatedAt: now,
      },
    ],
    workspaces: [
      {
        id: studioWorkspaceId,
        slug: "redscale-studio",
        name: "Redscale Studio",
        description: "Workspace principal para validar o MVP e seus fluxos persistidos.",
        plan: "FFA",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: betaWorkspaceId,
        slug: "fluxo-beta",
        name: "Fluxo Beta",
        description: "Workspace secundário para demonstrar o shell multi-tenant.",
        plan: "Early Access",
        createdAt: now,
        updatedAt: now,
      },
    ],
    memberships: [
      {
        id: randomUUID(),
        userId,
        workspaceId: studioWorkspaceId,
        role: "owner",
      },
      {
        id: randomUUID(),
        userId,
        workspaceId: betaWorkspaceId,
        role: "owner",
      },
    ],
    visualizations: [
      {
        id: viewId,
        workspaceId: studioWorkspaceId,
        ownerId: userId,
        title: "Onboarding do cliente FFA",
        summary: "Fluxo base persistido para validar criação, conexão, save e reopen.",
        theme: "ember",
        status: "active",
        nodes: template.nodes,
        edges: template.edges,
        viewport: template.viewport,
        createdAt: now,
        updatedAt: now,
      },
    ],
    templates: [
      {
        id: templateId,
        name: "Template genérico inicial",
        description: "Estrutura base com 5 cards e conexões para iniciar o primeiro fluxo útil.",
        nodes: template.nodes,
        edges: template.edges,
        workspaceId: null,
        createdAt: now,
        updatedAt: now,
      },
    ],
    notifications: [
      {
        id: randomUUID(),
        title: "Template base pronto",
        body: "Abra o fluxo onboarding para validar a reabertura do canvas.",
        kind: "success",
        readAt: null,
        userId,
        workspaceId: studioWorkspaceId,
        createdAt: now,
      },
      {
        id: randomUUID(),
        title: "Billing ainda stubado",
        body: "A área de assinatura foi mantida em modo demonstrativo até a definição do provedor final.",
        kind: "warning",
        readAt: null,
        userId,
        workspaceId: studioWorkspaceId,
        createdAt: now,
      },
    ],
    subscriptions: [
      {
        id: randomUUID(),
        workspaceId: studioWorkspaceId,
        provider: "pending",
        plan: "FFA",
        status: "stub",
        seats: 5,
        renewalAt: null,
      },
      {
        id: randomUUID(),
        workspaceId: betaWorkspaceId,
        provider: "pending",
        plan: "Beta",
        status: "stub",
        seats: 3,
        renewalAt: null,
      },
    ],
    auditEvents: [
      {
        id: randomUUID(),
        actorId: userId,
        workspaceId: studioWorkspaceId,
        kind: "seed.bootstrap",
        details: "Seed do MVP aplicada com template genérico, workspace principal e assinatura stubada.",
        createdAt: now,
      },
    ],
  };
}
