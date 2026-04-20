import { NextResponse, type NextRequest } from "next/server";

import {
  DEMO_USER_COOKIE,
  getDemoUserByKey,
  getDemoUserFromRequest,
  isDemoUserKey,
} from "@/lib/demo-session";

export async function GET(request: NextRequest) {
  const user = getDemoUserFromRequest(request);
  return NextResponse.json({ user });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const userKey = body?.userKey;

  if (!isDemoUserKey(userKey)) {
    return NextResponse.json(
      {
        error: "Invalid userKey. Use one of: alice, bob, cathy.",
      },
      { status: 400 },
    );
  }

  const user = getDemoUserByKey(userKey);

  const response = NextResponse.json({ ok: true, user });
  response.cookies.set(DEMO_USER_COOKIE, userKey, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });

  return response;
}
