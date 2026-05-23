import { createBlankViewAction, createTemplateViewAction } from "@/app/app/actions";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";

export default function NewViewPage() {
  return (
    <div className="space-y-5">
      <section className="panel-surface rounded-[30px] p-6 lg:p-8">
        <Pill>Nova visualização</Pill>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">Escolha como abrir o canvas do MVP</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted)]">
          O template base já nasce com 5 cards e conexões suficientes para validar o critério mínimo do produto. A opção em branco deixa o canvas livre para estruturar um fluxo do zero.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <form action={createBlankViewAction} className="panel-surface rounded-[30px] p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Modo 01</p>
          <h2 className="mt-4 font-display text-3xl font-semibold">Canvas em branco</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            Ideal para estruturar um processo novo mantendo apenas a shell de persistência e propriedades.
          </p>
          <Button className="mt-6" variant="secondary" type="submit">
            Criar do zero
          </Button>
        </form>

        <form action={createTemplateViewAction} className="panel-surface rounded-[30px] p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Modo 02</p>
          <h2 className="mt-4 font-display text-3xl font-semibold">Template genérico inicial</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            Abre com uma sequência pronta para demonstrar o fluxo obrigatório de criação, conexão, save e reopen.
          </p>
          <Button className="mt-6" type="submit">
            Criar com template
          </Button>
        </form>
      </section>
    </div>
  );
}
