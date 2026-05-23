import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pill } from "@/components/ui/pill";

export default function ForgotPasswordPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-1 items-center px-4 py-6">
      <section className="app-frame w-full rounded-[34px] p-6 lg:p-8">
        <Pill>Stub de recuperação</Pill>
        <h1 className="mt-4 font-display text-4xl font-semibold">Recuperação de senha preparada para integração futura.</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)]">
          O fluxo visual do MVP pede esta superfície, mas o disparo de e-mail transacional continua pendente até a definição do provedor real.
        </p>
        <div className="mt-6 grid gap-3">
          <Input placeholder="seu-email@empresa.com" type="email" />
          <div className="rounded-[18px] border border-[var(--border)] bg-white/80 px-4 py-3 text-sm text-[var(--muted)]">
            Nesta V1, use o login demo para validar o app sem reset real de senha.
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <Link className={buttonStyles("secondary")} href="/login">
            Voltar ao login
          </Link>
          <Link className={buttonStyles("ghost")} href="/">
            Ir para a landing
          </Link>
        </div>
      </section>
    </main>
  );
}
