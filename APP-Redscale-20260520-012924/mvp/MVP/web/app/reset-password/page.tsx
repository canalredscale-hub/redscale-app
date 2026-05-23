import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pill } from "@/components/ui/pill";

export default function ResetPasswordPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-1 items-center px-4 py-6">
      <section className="app-frame w-full rounded-[34px] p-6 lg:p-8">
        <Pill>Reset ainda controlado</Pill>
        <h1 className="mt-4 font-display text-4xl font-semibold">Tela reservada para o provider real de autenticação.</h1>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          O MVP mantém a rota pronta para suportar reset de senha no momento em que o provedor definitivo for escolhido.
        </p>
        <div className="mt-6 grid gap-3">
          <Input placeholder="Nova senha" type="password" />
          <Input placeholder="Confirme a nova senha" type="password" />
        </div>
        <Link className={buttonStyles("secondary", "mt-6")} href="/login">
          Voltar ao login
        </Link>
      </section>
    </main>
  );
}
