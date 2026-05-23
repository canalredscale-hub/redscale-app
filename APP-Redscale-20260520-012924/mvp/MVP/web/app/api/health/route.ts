import { NextResponse } from "next/server";

import { logEvent } from "@/lib/logger";
import { readStore } from "@/lib/store";

export const runtime = "nodejs";

export async function GET() {
  const store = await readStore();
  const users = store.users.length;
  const workspaces = store.workspaces.length;
  const views = store.visualizations.length;

  logEvent("healthcheck.hit", { users, workspaces, views });

  return NextResponse.json({
    ok: true,
    users,
    workspaces,
    views,
    checkedAt: new Date().toISOString(),
  });
}
