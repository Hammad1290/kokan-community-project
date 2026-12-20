import { NextRequest } from "next/server";
import { ApiError, callRpc, getSupabase, unwrapDb } from "@/lib/dashboard/server/supabase";
import {
  enforceRateLimit,
  requireStaff,
  verifyRequestOrigin,
} from "@/lib/dashboard/server/security";
import { formatPersonName, jsonError, jsonOk } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

/**
 * POST /api/requests/[id]/[action]
 * Processes `approve`, `reject`, or `reopen` workflow transitions on a member request.
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; action: string }> },
) {
  try {
    verifyRequestOrigin(req);
    const staff = await requireStaff(req);
    await enforceRateLimit(req, "write", 60, 60);

    const { id, action } = await params;
    const body = await req.json().catch(() => ({}));
    const reason = String(body?.reason || "")
      .trim()
      .slice(0, 1000);
    const actorName = formatPersonName(staff.profile) || staff.username;

    const supabase = getSupabase();
    const [settingsRes, reqRes] = await Promise.all([
      supabase
        .from("settings")
        .select("require_approval")
        .eq("id", 1)
        .maybeSingle(),
      supabase.from("card_requests").select("*").eq("id", id).maybeSingle(),
    ]);

    const settings = unwrapDb(settingsRes);
    const r = unwrapDb(reqRes);

    if (!r) {
      throw new ApiError(404, "Request not found");
    }

    if (action === "reopen") {
      if (staff.role !== "superadmin" || r.status !== "rejected" || !reason) {
        throw new ApiError(409, "Cannot reopen request");
      }
    } else if (
      r.status !== "pending" &&
      !(staff.role === "superadmin" && r.status === "pending_superadmin")
    ) {
      throw new ApiError(409, "Request already processed");
    }

    if (
      action === "approve" &&
      (staff.role === "superadmin" || !settings?.require_approval)
    ) {
      await callRpc<string>("issue_member_card_tx", {
        p_request_id: id,
        p_actor_username: staff.username,
        p_actor_name: actorName,
      });
      return jsonOk(null);
    }

    if (
      !["approve", "reject", "reopen"].includes(action) ||
      ((action === "reject" || action === "reopen") && !reason)
    ) {
      throw new ApiError(400, "Reason is required");
    }

    const memberLabel = formatPersonName(r);
    const nowIso = new Date().toISOString();

    if (action === "approve") {
      const updated = unwrapDb(
        await supabase
          .from("card_requests")
          .update({
            status: "pending_superadmin",
            admin_reviewed_by: staff.username,
            admin_reviewed_at: nowIso,
            version: r.version + 1,
          })
          .eq("id", id)
          .eq("version", r.version)
          .select("id")
          .maybeSingle(),
      );
      if (!updated) throw new ApiError(409, "Request already processed");

      await Promise.all([
        supabase.from("request_history").insert({
          request_id: id,
          actor: staff.username,
          action: "Admin Verified & Forwarded",
          reason: "",
        }),
        supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: actorName,
          action: "Admin Verified & Forwarded",
          target_id: id,
          target_label: memberLabel,
        }),
      ]);
    } else if (action === "reject") {
      const updated = unwrapDb(
        await supabase
          .from("card_requests")
          .update({
            status: "rejected",
            rejected_by: staff.username,
            rejected_at: nowIso,
            rejection_reason: reason,
            version: r.version + 1,
          })
          .eq("id", id)
          .eq("version", r.version)
          .select("id")
          .maybeSingle(),
      );
      if (!updated) throw new ApiError(409, "Request already processed");

      await Promise.all([
        supabase.from("request_history").insert({
          request_id: id,
          actor: staff.username,
          action: "Reject Request",
          reason,
        }),
        supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: actorName,
          action: "Reject Request",
          target_id: id,
          target_label: memberLabel,
          reason,
        }),
      ]);
    } else if (action === "reopen") {
      const updated = unwrapDb(
        await supabase
          .from("card_requests")
          .update({
            status: "pending",
            rejected_by: null,
            rejected_at: null,
            rejection_reason: null,
            version: r.version + 1,
          })
          .eq("id", id)
          .eq("version", r.version)
          .select("id")
          .maybeSingle(),
      );
      if (!updated) throw new ApiError(409, "Request already processed");

      await Promise.all([
        supabase.from("request_history").insert({
          request_id: id,
          actor: staff.username,
          action: "Reopen Request",
          reason,
        }),
        supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: actorName,
          action: "Reopen Request",
          target_id: id,
          target_label: memberLabel,
          reason,
        }),
      ]);
    }

    return jsonOk(null);
  } catch (err) {
    return jsonError(err);
  }
}
