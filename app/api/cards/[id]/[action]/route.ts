import { NextRequest } from "next/server";
import { ApiError, getSupabase, unwrapDb } from "@/lib/dashboard/server/supabase";
import {
  enforceRateLimit,
  requireStaff,
  verifyRequestOrigin,
} from "@/lib/dashboard/server/security";
import { formatPersonName, jsonError, jsonOk } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

/**
 * POST /api/cards/[id]/[action]
 * Allows a superadmin to `block`, `unblock`, or `renew` an issued membership card.
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; action: string }> },
) {
  try {
    verifyRequestOrigin(req);
    const staff = await requireStaff(req);
    await enforceRateLimit(req, "write", 60, 60);

    if (staff.role !== "superadmin") {
      throw new ApiError(403, "Only superadmin can manage issued cards");
    }

    const { id, action } = await params;
    const actorName = formatPersonName(staff.profile) || staff.username;
    const supabase = getSupabase();

    const card = unwrapDb(
      await supabase
        .from("membership_cards")
        .select("id, number, members!inner(full_name, sur_name)")
        .eq("id", id)
        .maybeSingle(),
    ) as any;

    if (!card) {
      throw new ApiError(404, "Card not found");
    }

    const member = card.members;
    const label = `${member?.full_name || ""} ${member?.sur_name || ""}`.trim() + ` (${card.number})`;
    const nowIso = new Date().toISOString();

    if (action === "block") {
      unwrapDb(
        await supabase
          .from("membership_cards")
          .update({
            blocked: true,
            blocked_at: nowIso,
            blocked_by: staff.username,
          })
          .eq("id", id),
      );
      unwrapDb(
        await supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: actorName,
          action: "Block Card",
          target_id: id,
          target_label: label,
        }),
      );
    } else if (action === "unblock") {
      unwrapDb(
        await supabase
          .from("membership_cards")
          .update({
            blocked: false,
            blocked_at: null,
            blocked_by: null,
          })
          .eq("id", id),
      );
      unwrapDb(
        await supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: actorName,
          action: "Unblock Card",
          target_id: id,
          target_label: label,
        }),
      );
    } else if (action === "renew") {
      const settings = unwrapDb(
        await supabase
          .from("settings")
          .select("default_card_validity_years")
          .eq("id", 1)
          .maybeSingle(),
      );
      const years = Math.max(
        1,
        Math.min(10, Number(settings?.default_card_validity_years) || 1),
      );
      const nextExpiry = new Date();
      nextExpiry.setFullYear(nextExpiry.getFullYear() + years);

      unwrapDb(
        await supabase
          .from("membership_cards")
          .update({
            expiry: nextExpiry.toISOString(),
            renewed_at: nowIso,
          })
          .eq("id", id),
      );
      unwrapDb(
        await supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: actorName,
          action: "Renew Card",
          target_id: id,
          target_label: label,
        }),
      );
    } else {
      throw new ApiError(400, "Unknown card action");
    }

    return jsonOk(null);
  } catch (err) {
    return jsonError(err);
  }
}
