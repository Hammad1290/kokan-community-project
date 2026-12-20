import { NextRequest } from "next/server";
import { callRpc } from "@/lib/dashboard/server/supabase";
import {
  enforceRateLimit,
  requireStaff,
  verifyRequestOrigin,
} from "@/lib/dashboard/server/security";
import { settingsSchema } from "@/lib/dashboard/server/validation";
import { formatPersonName, jsonError, jsonOk } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

/**
 * POST /api/settings
 * Updates global portal settings (superadmin only). If `requireSuperadminApproval`
 * is switched off, atomically issues cards for queued `pending_superadmin` requests.
 */
export async function POST(req: NextRequest) {
  try {
    verifyRequestOrigin(req);
    const staff = await requireStaff(req, true);
    await enforceRateLimit(req, "write", 60, 60);

    const body = settingsSchema.parse(await req.json());
    const actorName = formatPersonName(staff.profile) || staff.username;

    await callRpc<void>("update_settings_tx", {
      p_require_approval: body.requireSuperadminApproval,
      p_allow_public_applications: body.allowPublicApplications,
      p_default_card_validity_years: body.defaultCardValidityYears,
      p_card_number_prefix: body.cardNumberPrefix,
      p_actor_username: staff.username,
      p_actor_name: actorName,
    });

    return jsonOk(null);
  } catch (err) {
    return jsonError(err);
  }
}
