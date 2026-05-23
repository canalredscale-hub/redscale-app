import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";

const plans = [
  {
    name: "FFA",
    price: "R$ 0",
    summary: "Validar a primeira visualização útil com foco em ativação e retorno semanal.",
  },
  {
    name: "Beta",
    price: "R$ 79",
    summary: "Templates extras, mais assentos e suporte prioritário para os primeiros times.",
  },
  {
    name: "Scale",
    price: "Sob consulta",
    summary: "Camada futura com governança, autenticação ampliada e integrações reais.",
  },
];

export default function PricingPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-6 lg:px-6 lg:py-8">
      <section className="app-frame rounded-[34px] p-8 lg:p-10">
        <Pill>Pricing stubado para o MVP</Pill>
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-semibold tracking-tight">Planos claros para um produto que ainda está provando retenção.</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[var(--muted)]">
          O billing do MVP ainda não processa cobrança real. A tela existe para validar narrativa de planos, upgrades futuros e espaço para CTA comercial.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <article key={plan.name} className="panel-surface rounded-[28px] p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">{plan.name}</p>
            <h2 className="mt-4 font-display text-4xl font-semibold">{plan.price}</h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{plan.summary}</p>
            <Link className={buttonStyles(plan.name === "Beta" ? "secondary" : "ghost", "mt-6 w-full")} href="/login">
              Explorar no MVP
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
