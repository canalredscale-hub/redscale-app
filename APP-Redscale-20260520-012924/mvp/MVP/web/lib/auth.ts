import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";

import { SESSION_COOKIE_NAME } from "@/lib/constants";
import { readStore } from "@/lib/store";

type SessionPayload = {
  userId: string;
  workspaceId: string;
  role: string;
  email: string;
  name: string;
};

function getSessionSecret() {
  return new TextEncoder().encode(process.env.SESSION_SECRET ?? "redscale-dev-session-secret");
}

export async function createSession(payload: SessionPayload) {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSessionSecret());

  const store = await cookies();
  store.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE_NAME);
}

export async function getSession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    const verified = await jwtVerify<SessionPayload>(token, getSessionSecret());
    return verified.payload;
  } catch {
    await clearSession();
    return null;
  }
}

export async function getCurrentUserContext() {
  const session = await getSession();

  if (!session) {
    return null;
  }

  const store = await readStore();
  const user = store.users.find((item) => item.id === session.userId);

  if (!user) {
    await clearSession();
    return null;
  }

  const memberships = store.memberships
    .filter((membership) => membership.userId === user.id)
    .map((membership) => ({
      ...membership,
      workspace: store.workspaces.find((workspace) => workspace.id === membership.workspaceId)!,
    }))
    .sort((left, right) => left.workspace.name.localeCompare(right.workspace.name, "pt-BR"));

  if (memberships.length === 0) {
    await clearSession();
    return null;
  }

  const activeMembership = memberships.find((membership) => membership.workspaceId === session.workspaceId) ?? memberships[0];

  if (activeMembership.workspaceId !== session.workspaceId) {
    await createSession({
      ...session,
      workspaceId: activeMembership.workspaceId,
      role: activeMembership.role,
    });
  }

  return {
    session,
    user: {
      ...user,
      memberships,
    },
    workspaces: memberships.map((membership) => membership.workspace),
    activeMembership,
    activeWorkspace: activeMembership.workspace,
  };
}

export async function requireUserContext() {
  const context = await getCurrentUserContext();

  if (!context) {
    redirect("/login");
  }

  return context;
}
