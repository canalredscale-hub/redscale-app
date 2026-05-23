import { AppShell } from "@/components/app-shell";
import { requireUserContext } from "@/lib/auth";

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const context = await requireUserContext();

  return (
    <AppShell
      userName={context.user.name}
      userEmail={context.user.email}
      activeWorkspace={{
        id: context.activeWorkspace.id,
        name: context.activeWorkspace.name,
        plan: context.activeWorkspace.plan,
      }}
      workspaces={context.workspaces.map((workspace) => ({
        id: workspace.id,
        name: workspace.name,
        plan: workspace.plan,
      }))}
    >
      {children}
    </AppShell>
  );
}
