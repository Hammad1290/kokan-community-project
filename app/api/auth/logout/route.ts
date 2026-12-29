import { NextRequest } from "next/server";
import { getSupabase, unwrapDb } from "@/lib/dashboard/server/supabase";
import { requireStaff, verifyRequestOrigin } from "@/lib/dashboard/server/security";
import { jsonError, jsonOk } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

/**
 * POST /api/auth/logout
 * Deletes the active server-side session row and clears the `kcp_session` cookie.
 */
export async function POST(req: NextRequest) {
  try {
    verifyRequestOrigin(req);
    const staff = await requireStaff(req);
    const supabase = getSupabase();

    unwrapDb(await supabase.from("sessions").delete().eq("id", staff.sid));

    const res = jsonOk(null);
    res.cookies.delete("kcp_session");
    return res;
  } catch (err) {
    return jsonError(err);
  }
}
