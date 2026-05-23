import { NextResponse } from "next/server";
import { z } from "zod";

import { requireUserContext } from "@/lib/auth";
import { logEvent } from "@/lib/logger";
import { appendAuditEvent } from "@/lib/store";
import { getWorkspaceView, updateVisualization } from "@/lib/redscale";

export const runtime = "nodejs";

const updateSchema = z.object({
  title: z.string().min(2).max(80),
  summary: z.string().max(240),
  theme: z.string().max(24),
  status: z.string().max(24),
  viewport: z.object({
    x: z.number(),
    y: z.number(),
    zoom: z.number(),
  }),
  nodes: z.array(z.any()),
  edges: z.array(z.any()),
});

export async function GET(_: Request, { params }: { params: Promise<{ viewId: string }> }) {
  const context = await requireUserContext();
  const { viewId } = await params;
  const view = await getWorkspaceView(context.activeWorkspace.id, viewId);

  if (!view) {
    return NextResponse.json({ ok: false, error: "View não encontrada" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, view });
}

export async function PUT(request: Request, { params }: { params: Promise<{ viewId: string }> }) {
  const context = await requireUserContext();
  const { viewId } = await params;
  const payload = updateSchema.safeParse(await request.json());

  if (!payload.success) {
    return NextResponse.json({ ok: false, error: "Payload inválido" }, { status: 400 });
  }

  const existing = await getWorkspaceView(context.activeWorkspace.id, viewId);

  if (!existing) {
    return NextResponse.json({ ok: false, error: "View não encontrada" }, { status: 404 });
  }

  const updated = await updateVisualization({
    workspaceId: context.activeWorkspace.id,
    ownerId: context.user.id,
    viewId,
    title: payload.data.title,
    summary: payload.data.summary,
    status: payload.data.status,
    theme: payload.data.theme,
    snapshot: {
      nodes: payload.data.nodes,
      edges: payload.data.edges,
      viewport: payload.data.viewport,
    },
  });

  await appendAuditEvent({
    actorId: context.user.id,
    workspaceId: context.activeWorkspace.id,
    kind: "view.saved",
    details: `View ${viewId} salva com ${payload.data.nodes.length} cards e ${payload.data.edges.length} conexões.`,
  });

  logEvent("view.saved", {
    viewId,
    workspaceId: context.activeWorkspace.id,
    nodes: payload.data.nodes.length,
    edges: payload.data.edges.length,
  });

  return NextResponse.json({
    ok: true,
    updatedAt: updated.updatedAt,
  });
}
