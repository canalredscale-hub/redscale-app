import type { ReactNode } from "react";

import Link from "next/link";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

import { logoutAction, switchWorkspaceAction } from "@/app/app/actions";
import { APP_NAME } from "@/lib/constants";
import { buttonStyles } from "@/components/ui/button";
import { NavLink } from "@/components/ui/nav-link";
import { Pill } from "@/components/ui/pill";

type Workspace = {
  id: string;
  name: string;
  plan: string;
};

type AppShellProps = {
  userName: string;
  userEmail: string;
  activeWorkspace: Workspace;
  workspaces: Workspace[];
  children: ReactNode;
};

export function AppShell({
  userName,
  userEmail,
  activeWorkspace,
  workspaces,
  children,
}: AppShellProps) {
  const today = format(new Date(), "EEEE, dd 'de' MMMM", { locale: ptBR });

  return (
    <div className="min-h-screen p-4 lg:p-6">
      <div className="app-frame grid min-h-[calc(100vh-2rem)] gap-6 rounded-[30px] p-4 lg:grid-cols-[290px_minmax(0,1fr)] lg:p-6">
        <aside className="panel-surface flex flex-col gap-5 rounded-[28px] p-5">
          <div className="space-y-3">
            <Pill>{APP_NAME}</Pill>
            <div>
              <h1 className="font-display text-2xl font-semibold tracking-tight">Canvas operacional</h1>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Estruture visualizações persistidas com cards, conexões e contexto de workspace.
              </p>
            </div>
          </div>

          <div className="rounded-[26px] border border-[var(--border)] bg-[var(--surface-strong)]/70 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Workspace ativo</p>
            <h2 className="mt-2 font-display text-xl font-semibold">{activeWorkspace.name}</h2>
            <p className="text-sm text-[var(--muted)]">Plano {activeWorkspace.plan}</p>
            <form action={switchWorkspaceAction} className="mt-4 space-y-3">
              <select
                name="workspaceId"
                defaultValue={activeWorkspace.id}
                className="w-full rounded-[18px] border border-[var(--border)] bg-white/85 px-3 py-3 text-sm"
              >
                {workspaces.map((workspace) => (
                  <option key={workspace.id} value={workspace.id}>
                    {workspace.name}
                  </option>
                ))}
              </select>
              <button className={buttonStyles("ghost", "w-full")} type="submit">
                Trocar contexto
              </button>
            </form>
          </div>

          <nav className="flex flex-col gap-2">
            <NavLink href="/app" label="Visão geral" />
            <NavLink href="/app/views" label="Visualizações" />
            <NavLink href="/app/notifications" label="Notificações" />
            <NavLink href="/app/billing" label="Billing" />
            <NavLink href="/app/settings" label="Settings" />
          </nav>

          <div className="mt-auto rounded-[24px] border border-[var(--border)] bg-white/70 p-4 text-sm">
            <p className="font-semibold">{userName}</p>
            <p className="text-[var(--muted)]">{userEmail}</p>
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">{today}</p>
            <div className="mt-4 flex gap-2">
              <Link className={buttonStyles("secondary", "flex-1")} href="/app/views/new">
                Nova view
              </Link>
              <form action={logoutAction} className="flex-1">
                <button className={buttonStyles("ghost", "w-full")} type="submit">
                  Sair
                </button>
              </form>
            </div>
          </div>
        </aside>

        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
