import { NextRequest } from "next/server";
import { getSupabase, unwrapDb } from "@/lib/dashboard/server/supabase";
import { requireStaff } from "@/lib/dashboard/server/security";
import { getImageKitSigner, signPhotoUrl } from "@/lib/dashboard/server/imagekit";
import {
  jsonError,
  jsonOk,
  mapActivity,
  mapAdmin,
  mapCard,
  mapRequest,
} from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

/**
 * GET /api/dashboard
 * Single bootstrap endpoint called right after login (and on refresh).
 * Fetches all tabs' datasets in parallel over Supabase HTTP APIs so switching
 * between tabs requires zero extra API calls.
 */
export async function GET(req: NextRequest) {
  try {
    const staff = await requireStaff(req);
    const isSuper = staff.role === "superadmin";
    const supabase = getSupabase();
    const ik = getImageKitSigner();

    const [reqRes, cardRes, settingsRes, adminsRes, activityRes] =
      await Promise.all([
        supabase
          .from("card_requests")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(500),
        supabase
          .from("membership_cards")
          .select("*, members!inner(*)")
          .eq("members.deleted", false)
          .order("issued_at", { ascending: false })
          .limit(500),
        supabase
          .from("settings")
          .select(
            "require_approval, allow_public_applications, default_card_validity_years, card_number_prefix, updated_by",
          )
          .eq("id", 1)
          .maybeSingle(),
        isSuper
          ? supabase
              .from("admins")
              .select(
                "id, username, full_name, sur_name, age, branch, gender, email, phone, address, photo, file_id, enabled, created_at",
              )
              .eq("deleted", false)
              .order("created_at", { ascending: false })
              .limit(200)
          : Promise.resolve({ data: [], error: null }),
        isSuper
          ? supabase
              .from("activity_logs")
              .select(
                "id, actor_username, actor_name, action, target_id, target_label, reason, created_at",
              )
              .order("id", { ascending: false })
              .limit(300)
          : Promise.resolve({ data: [], error: null }),
      ]);

    const requestRows = unwrapDb(reqRes) || [];
    const cardRows = (unwrapDb(cardRes) || []) as any[];
    const settingsRow = unwrapDb(settingsRes);
    const adminRows = unwrapDb(adminsRes) || [];
    const activityRows = unwrapDb(activityRes) || [];

    // Fast O(N) in-memory lookup maps joining requests <-> cards without complex SQL views
    const requestById = new Map<string, any>();
    for (const r of requestRows) {
      requestById.set(r.id, r);
    }

    const cardByRequestId = new Map<string, any>();
    for (const c of cardRows) {
      if (c?.members?.request_id) {
        cardByRequestId.set(c.members.request_id, c);
      }
    }

    return jsonOk({
      me: {
        id: staff.id,
        username: staff.username,
        role: staff.role,
        expires: staff.expires,
        profile: {
          ...staff.profile,
          photo: signPhotoUrl(ik, staff.profile.photo),
        },
      },
      requests: requestRows.map((r) =>
        mapRequest(r, cardByRequestId.get(r.id), ik),
      ),
      cards: cardRows.map((c) =>
        mapCard(c, c.members, requestById.get(c.members?.request_id), ik),
      ),
      settings: {
        requireSuperadminApproval: settingsRow?.require_approval ?? true,
        allowPublicApplications: settingsRow?.allow_public_applications ?? true,
        defaultCardValidityYears:
          settingsRow?.default_card_validity_years ?? 1,
        cardNumberPrefix: settingsRow?.card_number_prefix || "KCP",
        updatedBy: settingsRow?.updated_by || null,
      },
      admins: adminRows.map((adm) => mapAdmin(adm, ik)),
      activity: activityRows.map(mapActivity),
    });
  } catch (err) {
    return jsonError(err);
  }
}
