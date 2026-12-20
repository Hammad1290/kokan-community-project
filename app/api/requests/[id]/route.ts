import { NextRequest } from "next/server";
import { ApiError, getSupabase, unwrapDb } from "@/lib/dashboard/server/supabase";
import { requireStaff } from "@/lib/dashboard/server/security";
import { getImageKitSigner } from "@/lib/dashboard/server/imagekit";
import { jsonError, jsonOk, mapRequest } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

/**
 * GET /api/requests/[id]
 * Returns a single card request with its issued card summary (if any) and audit history.
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await requireStaff(req);
    const { id } = await params;
    const supabase = getSupabase();

    const [reqRes, memberRes, histRes] = await Promise.all([
      supabase.from("card_requests").select("*").eq("id", id).maybeSingle(),
      supabase
        .from("members")
        .select("id, membership_cards(number, expiry, issued_at, renewed_at, blocked)")
        .eq("request_id", id)
        .maybeSingle(),
      supabase
        .from("request_history")
        .select("id, actor, action, reason, created_at")
        .eq("request_id", id)
        .order("id", { ascending: false }),
    ]);

    const row = unwrapDb(reqRes);
    if (!row) {
      throw new ApiError(404, "Request not found");
    }

    const memberData = unwrapDb(memberRes) as any;
    const cardInfo = Array.isArray(memberData?.membership_cards)
      ? memberData.membership_cards[0]
      : memberData?.membership_cards;
    const historyRows = unwrapDb(histRes) || [];

    const ik = getImageKitSigner();
    return jsonOk({
      ...mapRequest(row, cardInfo, ik),
      history: historyRows.map((h) => ({
        id: h.id,
        actor: h.actor,
        action: h.action,
        reason: h.reason || "",
        createdAt: h.created_at,
      })),
    });
  } catch (err) {
    return jsonError(err);
  }
}
