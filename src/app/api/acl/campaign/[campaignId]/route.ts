import { NextResponse, type NextRequest } from "next/server";

import { canAccessCampaign } from "@/lib/demo-authz";
import { getCampaignById } from "@/lib/demo-data";
import { getDemoUserFromRequest } from "@/lib/demo-session";

export async function GET(
  request: NextRequest,
  ctx: { params: Promise<{ campaignId: string }> },
) {
  const { campaignId } = await ctx.params;

  const campaign = getCampaignById(campaignId);
  if (!campaign) {
    return NextResponse.json(
      { error: "Not found", campaignId },
      { status: 404 },
    );
  }

  const user = getDemoUserFromRequest(request);
  const allowed = canAccessCampaign(user, campaign);

  if (!allowed) {
    return NextResponse.json(
      {
        error: "Forbidden",
        campaignId,
        user,
      },
      { status: 403 },
    );
  }

  return NextResponse.json({
    requestId: crypto.randomUUID(),
    user,
    campaign,
  });
}
