import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

import type { DemoUser, DemoUserKey } from "@/lib/demo-authz";

export const DEMO_USER_COOKIE = "demo_user" as const;

export const DEMO_USERS: Record<DemoUserKey, DemoUser> = {
  alice: {
    key: "alice",
    displayName: "Alice (admin)",
    role: "admin",
    assignedClientIds: ["A", "B", "C"],
  },
  bob: {
    key: "bob",
    displayName: "Bob (manager)",
    role: "manager",
    assignedClientIds: ["A", "B"],
  },
  cathy: {
    key: "cathy",
    displayName: "Cathy (client)",
    role: "client",
    clientId: "B",
    assignedClientIds: [],
  },
};

export function isDemoUserKey(value: unknown): value is DemoUserKey {
  return value === "alice" || value === "bob" || value === "cathy";
}

export function getDemoUserByKey(key: DemoUserKey) {
  return DEMO_USERS[key];
}

export function getDemoUserFromCookieValue(value: string | undefined | null) {
  if (value && isDemoUserKey(value)) return getDemoUserByKey(value);
  return DEMO_USERS.alice;
}

export function getDemoUserFromRequest(request: NextRequest) {
  const cookie = request.cookies.get(DEMO_USER_COOKIE)?.value;
  return getDemoUserFromCookieValue(cookie);
}

export async function getCurrentDemoUser() {
  const store = await cookies();
  const cookie = store.get(DEMO_USER_COOKIE)?.value;
  return getDemoUserFromCookieValue(cookie);
}
