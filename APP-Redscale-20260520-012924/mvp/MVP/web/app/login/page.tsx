import Link from "next/link";
import { redirect } from "next/navigation";

import { loginAction } from "@/app/login/actions";
import { Button, buttonStyles } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pill } from "@/components/ui/pill";
import { DEMO_CREDENTIALS } from "@/lib/constants";
import { getCurrentUserContext } from "@/lib/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const context = await getCurrentUserContext();

  if (context) {
    redirect("/app");
  }

  const params = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-1 items-center px-4 py-6 lg:px-6">
      <div className="app-frame grid w-full gap-6 rounded-[34px] p-6 lg:grid-cols-[1fr_430px] lg:p-8">
        <section className="rounded-[30px] bg-[linear-gradient(135deg,#1f1b18,#413426)] p-6 text-[var(--surface)] lg:p-8">
          <Pill className="border-white/20 bg-white/10 text-white/70">Acesso de validação</Pill>
          <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight">Entre com credenciais locais e valide o fluxo ponta a ponta.</h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-white/74">
            O provider final de auth ainda está pendente, então este build usa sessão local por e-mail e senha apenas para provar a jornada crítica do MVP.
          </p>
          <div className="mt-8 rounded-[26px] border border-white/12 bg-white/8 p-5 text-sm leading-7 text-white/82">
            <strong>Demo:</strong>
            <br />
            {DEMO_CREDENTIALS.email}
            <br />
            {DEMO_CREDENTIALS.password}
          </div>
        </section>

        <section className="panel-surface rounded-[30px] p-6">
          <h2 className="font-display text-3xl font-semibold">Login simples</h2>
          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">Acesse a lista de visualizações, crie um novo fluxo e teste save/reopen.</p>

          <form action={loginAction} className="mt-6 space-y-4">
            <Input defaultValue={DEMO_CREDENTIALS.email} name="email" type="email" placeholder="seu-email@empresa.com" required />
            <Input defaultValue={DEMO_CREDENTIALS.password} name="password" type="password" placeholder="Sua senha" required />
            {params.error ? (
              <div className="rounded-[18px] border border-[rgba(185,56,47,0.18)] bg-[rgba(185,56,47,0.08)] px-4 py-3 text-sm text-[var(--danger)]">
                {params.error}
              </div>
            ) : null}
            <Button className="w-full" type="submit">
              Entrar no app
            </Button>
          </form>

          <div className="mt-5 flex items-center justify-between gap-3 text-sm">
            <Link className="text-[var(--muted)] hover:text-[var(--foreground)]" href="/forgot-password">
              Esqueci a senha
            </Link>
            <Link className={buttonStyles("ghost")} href="/">
              Voltar para a landing
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
