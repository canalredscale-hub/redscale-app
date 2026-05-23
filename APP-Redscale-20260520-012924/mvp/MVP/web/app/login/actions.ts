"use server";

import { compare } from "bcryptjs";
import { redirect } from "next/navigation";

import { createSession } from "@/lib/auth";
import { logEvent } from "@/lib/logger";
import { readStore } from "@/lib/store";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    redirect("/login?error=Preencha%20e-mail%20e%20senha");
  }

  const store = await readStore();
  const user = store.users.find((item) => item.email === email);

  if (!user) {
    redirect("/login?error=Credenciais%20inv%C3%A1lidas");
  }

  const validPassword = await compare(password, user.passwordHash);

  if (!validPassword) {
    redirect("/login?error=Credenciais%20inv%C3%A1lidas");
  }

  const memberships = store.memberships.filter((item) => item.userId === user.id);

  if (memberships.length === 0) {
    redirect("/login?error=Credenciais%20inv%C3%A1lidas");
  }

  const membership = memberships[0];

  await createSession({
    userId: user.id,
    workspaceId: membership.workspaceId,
    role: membership.role,
    email: user.email,
    name: user.name,
  });

  logEvent("auth.login", {
    userId: user.id,
    workspaceId: membership.workspaceId,
  });

  redirect("/app");
}
