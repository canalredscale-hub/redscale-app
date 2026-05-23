import { BILLING_PENDING_NOTE } from "@/lib/constants";
import { requireUserContext } from "@/lib/auth";
import { getWorkspaceBilling } from "@/lib/redscale";
import { Pill } from "@/components/ui/pill";

export default async function BillingPage() {
  const context = await requireUserContext();
  const billing = await getWorkspaceBilling(context.activeWorkspace.id);

  return (
    <div className="space-y-5">
      <section className="panel-surface rounded-[30px] p-6 lg:p-8">
        <Pill>Billing stubado</Pill>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">Planos e assinatura prontos para a troca do provedor real.</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted)]">{BILLING_PENDING_NOTE}</p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="panel-surface rounded-[28px] p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Plano atual</p>
          <p className="mt-4 font-display text-4xl font-semibold">{billing?.plan ?? "FFA"}</p>
        </article>
        <article className="panel-surface rounded-[28px] p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Seats</p>
          <p className="mt-4 font-display text-4xl font-semibold">{billing?.seats ?? 5}</p>
        </article>
        <article className="panel-surface rounded-[28px] p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Status</p>
          <p className="mt-4 font-display text-4xl font-semibold">{billing?.status ?? "stub"}</p>
        </article>
      </section>
    </div>
  );
}
