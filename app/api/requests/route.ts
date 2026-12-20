import { NextRequest } from "next/server";
import { getSupabase, unwrapSingle } from "@/lib/dashboard/server/supabase";
import {
  enforceRateLimit,
  requireStaff,
  verifyRequestOrigin,
} from "@/lib/dashboard/server/security";
import { memberSchema } from "@/lib/dashboard/server/validation";
import { deletePhoto, uploadPhoto } from "@/lib/dashboard/server/imagekit";
import { formatPersonName, jsonError, jsonOk } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

/**
 * POST /api/requests
 * Creates a manual walk-in member card request on behalf of a staff member.
 */
export async function POST(req: NextRequest) {
  try {
    verifyRequestOrigin(req);
    const staff = await requireStaff(req);
    await enforceRateLimit(req, "write", 60, 60);

    const form = await req.formData();
    const parsed = memberSchema.parse(Object.fromEntries(form));
    const image = await uploadPhoto(form.get("photo"));
    const actorName = formatPersonName(staff.profile) || staff.username;
    const supabase = getSupabase();

    try {
      const created = unwrapSingle(
        await supabase
          .from("card_requests")
          .insert({
            full_name: parsed.fullName,
            sur_name: parsed.surName,
            age: parsed.age,
            branch: parsed.branch,
            gender: parsed.gender,
            email: parsed.email,
            phone: parsed.phone,
            blood_group: parsed.bloodGroup,
            address: parsed.address,
            not_a_member: Boolean(parsed.NotAMember),
            photo: image.photo,
            file_id: image.fileId,
            submitted_by: `${actorName} (${staff.role})`,
          })
          .select("id")
          .single(),
      );

      await Promise.all([
        supabase.from("request_history").insert({
          request_id: created.id,
          actor: staff.username,
          action: "Manual Member Submission",
          reason: "",
        }),
        supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: actorName,
          action: "Manual Member Submission",
          target_id: created.id,
          target_label: `${parsed.fullName} ${parsed.surName}`,
        }),
      ]);

      return jsonOk(created);
    } catch (err) {
      await deletePhoto(image.fileId);
      throw err;
    }
  } catch (err) {
    return jsonError(err);
  }
}
