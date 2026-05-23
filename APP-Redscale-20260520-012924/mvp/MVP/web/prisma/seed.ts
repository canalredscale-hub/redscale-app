import { hash } from "bcryptjs";

import { DEMO_CREDENTIALS } from "@/lib/constants";
import { getGenericTemplate } from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";

async function main() {
  await prisma.auditEvent.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.visualization.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.template.deleteMany();
  await prisma.membership.deleteMany();
  await prisma.user.deleteMany();
  await prisma.workspace.deleteMany();

  const passwordHash = await hash(DEMO_CREDENTIALS.password, 10);

  const user = await prisma.user.create({
    data: {
      email: DEMO_CREDENTIALS.email,
      name: "Equipe Redscale Demo",
      passwordHash,
    },
  });

  const workspaces = await Promise.all([
    prisma.workspace.create({
      data: {
        slug: "redscale-studio",
        name: "Redscale Studio",
        description: "Workspace principal para validar o MVP e seus fluxos persistidos.",
        plan: "FFA",
      },
    }),
    prisma.workspace.create({
      data: {
        slug: "fluxo-beta",
        name: "Fluxo Beta",
        description: "Workspace secundário para mostrar o shell multi-tenant.",
        plan: "Early Access",
      },
    }),
  ]);

  await Promise.all(
    workspaces.map((workspace) =>
      prisma.membership.create({
        data: {
          userId: user.id,
          workspaceId: workspace.id,
          role: "owner",
        },
      }),
    ),
  );

  const template = getGenericTemplate();

  await prisma.template.create({
    data: {
      name: "Template genérico inicial",
      description: "Estrutura base com 5 cards e conexões para iniciar o primeiro fluxo útil.",
      nodesJson: JSON.stringify(template.nodes),
      edgesJson: JSON.stringify(template.edges),
      workspaceId: null,
    },
  });

  await prisma.visualization.create({
    data: {
      workspaceId: workspaces[0].id,
      ownerId: user.id,
      title: "Onboarding do cliente FFA",
      summary: "Fluxo base persistido para validar criação, conexão, save e reopen.",
      theme: "ember",
      status: "active",
      nodesJson: JSON.stringify(template.nodes),
      edgesJson: JSON.stringify(template.edges),
      viewportJson: JSON.stringify(template.viewport),
    },
  });

  await prisma.subscription.createMany({
    data: [
      {
        workspaceId: workspaces[0].id,
        provider: "pending",
        plan: "FFA",
        status: "stub",
        seats: 5,
      },
      {
        workspaceId: workspaces[1].id,
        provider: "pending",
        plan: "Beta",
        status: "stub",
        seats: 3,
      },
    ],
  });

  await prisma.notification.createMany({
    data: [
      {
        userId: user.id,
        workspaceId: workspaces[0].id,
        title: "Template base pronto",
        body: "Abra o fluxo onboarding para validar a reabertura do canvas.",
        kind: "success",
      },
      {
        userId: user.id,
        workspaceId: workspaces[0].id,
        title: "Billing ainda stubado",
        body: "A área de assinatura foi mantida em modo demonstrativo até a definição do provedor final.",
        kind: "warning",
      },
    ],
  });

  await prisma.auditEvent.create({
    data: {
      actorId: user.id,
      workspaceId: workspaces[0].id,
      kind: "seed.bootstrap",
      details: "Seed do MVP aplicada com template genérico, workspace principal e assinatura stubada.",
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
