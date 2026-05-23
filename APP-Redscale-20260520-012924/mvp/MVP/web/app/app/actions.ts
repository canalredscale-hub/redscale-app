"use server";

import { redirect } from "next/navigation";

import { clearSession, createSession, requireUserContext } from "@/lib/auth";
import { logEvent } from "@/lib/logger";
import { createVisualization } from "@/lib/redscale";

export async function logoutAction() {
  const context = await requireUserContext();

  await clearSession();
  logEvent("auth.logout", { userId: context.user.id, workspaceId: context.activeWorkspace.id });

  redirect("/login");
}

export async function switchWorkspaceAction(formData: FormData) {
  const context = await requireUserContext();
  const workspaceId = String(formData.get("workspaceId") ?? "");
  const membership = context.user.memberships.find((item) => item.workspaceId === workspaceId);

  if (!membership) {
    redirect("/app");
  }

  await createSession({
    userId: context.user.id,
    workspaceId: membership.workspaceId,
    role: membership.role,
    email: context.user.email,
    name: context.user.name,
  });

  redirect("/app");
}

export async function createBlankViewAction() {
  const context = await requireUserContext();
  const view = await createVisualization({
    workspaceId: context.activeWorkspace.id,
    ownerId: context.user.id,
    mode: "blank",
  });

  redirect(`/app/views/${view.id}`);
}

export async function createTemplateViewAction() {
  const context = await requireUserContext();
  const view = await createVisualization({
    workspaceId: context.activeWorkspace.id,
    ownerId: context.user.id,
    mode: "template",
  });

  redirect(`/app/views/${view.id}`);
}
