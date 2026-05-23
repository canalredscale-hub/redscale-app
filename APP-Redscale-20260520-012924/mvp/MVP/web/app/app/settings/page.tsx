import { AUTH_PENDING_NOTE, BILLING_PENDING_NOTE } from "@/lib/constants";
import { Pill } from "@/components/ui/pill";

export default function SettingsPage() {
  return (
    <div className="space-y-5">
      <section className="panel-surface rounded-[30px] p-6 lg:p-8">
        <Pill>Configurações do MVP</Pill>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">Decisões abertas e guardrails da primeira versão.</h1>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="panel-surface rounded-[28px] p-5">
          <h2 className="font-display text-2xl font-semibold">Autenticação</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{AUTH_PENDING_NOTE}</p>
        </article>
        <article className="panel-surface rounded-[28px] p-5">
          <h2 className="font-display text-2xl font-semibold">Billing</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{BILLING_PENDING_NOTE}</p>
        </article>
      </section>
    </div>
  );
}
