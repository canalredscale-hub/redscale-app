import Link from "next/link";
import { ArrowRight, LayoutGrid, LockKeyhole, Save } from "lucide-react";

import { buttonStyles } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { DEMO_CREDENTIALS } from "@/lib/constants";

export default function Home() {
  return (
    <main className="px-4 py-5 lg:px-6 lg:py-6">
      <section className="app-frame overflow-hidden rounded-[34px] p-6 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <Pill>Whiteboard inteligente para trabalho vivo</Pill>
            <div className="space-y-4">
              <h1 className="max-w-3xl font-display text-5xl font-semibold tracking-tight lg:text-7xl">
                Crie, conecte, salve e reabra fluxos visuais sem transformar o MVP em CRM cedo demais.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[var(--muted)]">
                O MVP da Redscale prova valor no comportamento do canvas: cards flexíveis, conexões por intenção e persistência
                confiável por workspace.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link className={buttonStyles("primary")} href="/login">
                Entrar no MVP
              </Link>
              <Link className={buttonStyles("ghost")} href="/pricing">
                Ver planos
              </Link>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-[24px] border border-[var(--border)] bg-white/72 p-4">
                <LayoutGrid className="mb-4 size-5 text-[var(--accent)]" />
                <h2 className="font-display text-xl font-semibold">Canvas rico</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">React Flow com mini mapa, resize, painel lateral e conexão manual ou por proximidade.</p>
              </div>
              <div className="rounded-[24px] border border-[var(--border)] bg-white/72 p-4">
                <Save className="mb-4 size-5 text-[var(--teal)]" />
                <h2 className="font-display text-xl font-semibold">Persistência real</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Visualizações ficam salvas por workspace para reabertura consistente do fluxo.</p>
              </div>
              <div className="rounded-[24px] border border-[var(--border)] bg-white/72 p-4">
                <LockKeyhole className="mb-4 size-5 text-[var(--gold)]" />
                <h2 className="font-display text-xl font-semibold">Shell multi-tenant</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Cada workspace mantém contexto próprio desde a primeira validação local.</p>
              </div>
            </div>
          </div>

          <div className="panel-surface rounded-[30px] p-5">
            <div className="rounded-[26px] bg-[linear-gradient(135deg,#1f1b18,#413426)] p-5 text-[var(--surface)]">
              <div className="mb-12 flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-white/60">Fluxo demonstrativo</p>
                  <p className="mt-2 font-display text-2xl font-semibold">Onboarding do cliente FFA</p>
                </div>
                <span className="rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.14em] text-white/70">ativo</span>
              </div>
              <div className="space-y-3">
                <div className="rounded-[22px] bg-[linear-gradient(135deg,#cc6c3f,#a44e2b)] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/65">Card 01</p>
                  <p className="mt-3 font-display text-2xl font-semibold">Intake de demanda</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[22px] bg-[linear-gradient(135deg,#d5a657,#ad7e35)] p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/65">Card 02</p>
                    <p className="mt-3 font-display text-xl font-semibold">Mapa de contexto</p>
                  </div>
                  <div className="rounded-[22px] bg-[linear-gradient(135deg,#2b7a78,#175150)] p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/65">Card 03</p>
                    <p className="mt-3 font-display text-xl font-semibold">Fluxo operacional</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-[24px] border border-[var(--border)] bg-white/80 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Acesso de teste</p>
              <p className="mt-3 text-sm leading-7">
                <strong>E-mail:</strong> {DEMO_CREDENTIALS.email}
                <br />
                <strong>Senha:</strong> {DEMO_CREDENTIALS.password}
              </p>
              <Link className={buttonStyles("secondary", "mt-4 w-full")} href="/login">
                Abrir o canvas <ArrowRight className="ml-2 size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
