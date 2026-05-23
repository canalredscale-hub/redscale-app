import { notFound } from "next/navigation";

import { RedscaleEditor } from "@/components/editor/redscale-editor";
import { requireUserContext } from "@/lib/auth";
import { getWorkspaceView } from "@/lib/redscale";

export default async function ViewEditorPage({
  params,
}: {
  params: Promise<{ viewId: string }>;
}) {
  const { viewId } = await params;
  const context = await requireUserContext();
  const view = await getWorkspaceView(context.activeWorkspace.id, viewId);

  if (!view) {
    notFound();
  }

  return <RedscaleEditor initialView={view} workspaceName={context.activeWorkspace.name} />;
}
