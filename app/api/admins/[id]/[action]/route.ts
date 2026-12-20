import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { ApiError, getSupabase, unwrapDb } from "@/lib/dashboard/server/supabase";
import {
  enforceRateLimit,
  requireStaff,
  verifyRequestOrigin,
} from "@/lib/dashboard/server/security";
import { resetPasswordSchema } from "@/lib/dashboard/server/validation";
import { formatPersonName, jsonError, jsonOk } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

/**
 * POST /api/admins/[id]/[action]
 * Allows superadmin to `enable`, `disable`, or `reset-password` for an admin account.
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; action: string }> },
) {
  try {
    verifyRequestOrigin(req);
    const staff = await requireStaff(req, true);
    await enforceRateLimit(req, "write", 60, 60);

    const { id, action } = await params;
    const actorName = formatPersonName(staff.profile) || staff.username;
    const supabase = getSupabase();

    const target = unwrapDb(
      await supabase
        .from("admins")
        .select("id, username, first_name, last_name")
        .eq("id", id)
        .eq("deleted", false)
        .maybeSingle(),
    );

    if (!target) {
      throw new ApiError(404, "Admin not found");
    }

    const targetLabel = `${target.first_name} ${target.last_name} (${target.username})`;

    if (action === "enable" || action === "disable") {
      const enabled = action === "enable";
      unwrapDb(
        await supabase.from("admins").update({ enabled }).eq("id", id),
      );
      await Promise.all([
        supabase.from("sessions").delete().eq("actor", id),
        supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: actorName,
          action: enabled ? "Enable Admin" : "Disable Admin",
          target_id: id,
          target_label: targetLabel,
        }),
      ]);
      return jsonOk(null);
    }

    if (action === "reset-password") {
      const body = resetPasswordSchema.parse(await req.json());
      const passwordHash = await bcrypt.hash(body.password, 12);

      unwrapDb(
        await supabase
          .from("admins")
          .update({ password_hash: passwordHash })
          .eq("id", id),
      );
      await Promise.all([
        supabase.from("sessions").delete().eq("actor", id),
        supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: actorName,
          action: "Reset Password",
          target_id: id,
          target_label: targetLabel,
        }),
      ]);
      return jsonOk(null);
    }

    throw new ApiError(400, "Unknown admin action");
  } catch (err) {
    return jsonError(err);
  }
}
