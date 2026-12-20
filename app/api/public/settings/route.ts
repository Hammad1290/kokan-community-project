import { getSupabase, unwrapDb } from "@/lib/dashboard/server/supabase";
import { jsonError, jsonOk } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

/**
 * GET /api/public/settings
 * Returns public portal flags (`allowPublicApplications` and `cardNumberPrefix`).
 */
export async function GET() {
  try {
    const supabase = getSupabase();
    const settings = unwrapDb(
      await supabase
        .from("settings")
        .select("allow_public_applications, card_number_prefix")
        .eq("id", 1)
        .maybeSingle(),
    );

    return jsonOk({
      allowPublicApplications: settings?.allow_public_applications ?? true,
      cardNumberPrefix: settings?.card_number_prefix || "KCP",
    });
  } catch (err) {
    return jsonError(err);
  }
}
