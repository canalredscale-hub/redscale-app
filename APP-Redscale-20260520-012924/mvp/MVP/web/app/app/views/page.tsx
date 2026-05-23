import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { requireUserContext } from "@/lib/auth";
import { getWorkspaceViews } from "@/lib/redscale";

export default async function ViewsPage() {
  const context = await requireUserContext();
  const views = await getWorkspaceViews(context.activeWorkspace.id);

  return (
    <div className="space-y-5">
      <section className="panel-surface rounded-[30px] p-6 lg:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Pill>Biblioteca de fluxos</Pill>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">Visualizações persistidas por workspace</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)]">
              Abra, duplique o raciocínio, evolua e salve o estado do canvas sem perder contexto.
            </p>
          </div>
          <Link className={buttonStyles("secondary")} href="/app/views/new">
            Nova visualização
          </Link>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {views.map((view) => (
          <Link key={view.id} href={`/app/views/${view.id}`} className="panel-surface rounded-[28px] p-5 transition hover:-translate-y-0.5 hover:bg-white">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold">{view.title}</h2>
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-3 py-1 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                {view.status}
              </span>
            </div>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{view.summary}</p>
            <div className="mt-4 flex gap-2 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              <span>{view.nodeCount} cards</span>
              <span>•</span>
              <span>{view.edgeCount} conexões</span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
