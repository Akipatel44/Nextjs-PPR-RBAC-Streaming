import { NextResponse, type NextRequest } from "next/server";

import { hasPermission } from "@/lib/demo-authz";
import { getDemoUserFromRequest } from "@/lib/demo-session";

export async function GET(request: NextRequest) {
  const user = getDemoUserFromRequest(request);

  if (!hasPermission(user, "finance:read")) {
    return NextResponse.json(
      {
        error: "Forbidden",
        requiredPermission: "finance:read",
        user,
      },
      { status: 403 },
    );
  }

  return NextResponse.json({
    requestId: crypto.randomUUID(),
    generatedAt: new Date().toISOString(),
    user,
    summary: {
      mrrUsd: 12540,
      activeSubscriptions: 187,
      refundsThisMonth: 3,
    },
  });
}
