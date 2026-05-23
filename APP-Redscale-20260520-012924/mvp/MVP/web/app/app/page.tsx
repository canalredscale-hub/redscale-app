import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { requireUserContext } from "@/lib/auth";
import { getDashboardSnapshot } from "@/lib/redscale";

export default async function DashboardPage() {
  const context = await requireUserContext();
  const dashboard = await getDashboardSnapshot(context.activeWorkspace.id, context.user.id);

  return (
    <div className="space-y-5">
      <section className="panel-surface rounded-[30px] p-6 lg:p-8">
        <Pill>Visão geral do MVP</Pill>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight">Fluxos úteis salvos com contexto de workspace.</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)]">
              Este shell valida criação, persistência e reabertura. O foco continua no canvas e não em colaboração realtime ou automação pesada.
            </p>
          </div>
          <Link className={buttonStyles("secondary")} href="/app/views/new">
            Criar nova visualização
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {[
          ["Views recentes", dashboard.totalViews],
          ["Cards no workspace", dashboard.nodeCount],
          ["Templates ativos", dashboard.templates],
          ["Membros no contexto", dashboard.members],
        ].map(([label, value]) => (
          <article key={label} className="panel-surface rounded-[28px] p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">{label}</p>
            <p className="mt-4 font-display text-4xl font-semibold">{value}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="panel-surface rounded-[30px] p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold">Visualizações recentes</h2>
            <Link className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]" href="/app/views">
              Ver tudo
            </Link>
          </div>
          <div className="mt-5 space-y-3">
            {dashboard.recentViews.map((view) => (
              <Link
                key={view.id}
                href={`/app/views/${view.id}`}
                className="flex flex-col gap-2 rounded-[24px] border border-[var(--border)] bg-white/70 p-4 transition hover:bg-white"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold">{view.title}</h3>
                  <span className="rounded-full bg-[var(--surface-strong)] px-3 py-1 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                    {view.status}
                  </span>
                </div>
                <p className="text-sm leading-7 text-[var(--muted)]">{view.summary}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  {view.nodeCount} cards · {view.edgeCount} conexões
                </p>
              </Link>
            ))}
          </div>
        </article>

        <article className="panel-surface rounded-[30px] p-6">
          <h2 className="font-display text-2xl font-semibold">Guardrails herdados</h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--muted)]">
            <li>Sem colaboração em tempo real no MVP.</li>
            <li>Sem billing operacional: apenas leitura e contexto comercial.</li>
            <li>Sem uso do produto como CRM na comunicação inicial.</li>
            <li>Shell multi-tenant com isolamento lógico desde a V1.</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
