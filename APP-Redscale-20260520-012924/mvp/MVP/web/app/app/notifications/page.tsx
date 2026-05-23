import { Pill } from "@/components/ui/pill";
import { requireUserContext } from "@/lib/auth";
import { getNotifications } from "@/lib/redscale";

export default async function NotificationsPage() {
  const context = await requireUserContext();
  const notifications = await getNotifications(context.user.id);

  return (
    <div className="space-y-5">
      <section className="panel-surface rounded-[30px] p-6 lg:p-8">
        <Pill>Notificações</Pill>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">Sinais operacionais e lembretes do MVP</h1>
      </section>

      <section className="space-y-4">
        {notifications.map((notification) => (
          <article key={notification.id} className="panel-surface rounded-[28px] p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold">{notification.title}</h2>
              <span className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">{notification.kind}</span>
            </div>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{notification.body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
