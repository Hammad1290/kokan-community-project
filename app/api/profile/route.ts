import { NextRequest } from "next/server";
import { ApiError, getSupabase, unwrapDb } from "@/lib/dashboard/server/supabase";
import {
  enforceRateLimit,
  requireStaff,
  verifyRequestOrigin,
} from "@/lib/dashboard/server/security";
import { profileSchema } from "@/lib/dashboard/server/validation";
import { deletePhoto, uploadPhoto } from "@/lib/dashboard/server/imagekit";
import { formatPersonName, jsonError, jsonOk } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

/**
 * POST /api/profile
 * Updates the currently signed-in admin or superadmin's own profile.
 */
export async function POST(req: NextRequest) {
  try {
    verifyRequestOrigin(req);
    const staff = await requireStaff(req);
    await enforceRateLimit(req, "write", 60, 60);

    const form = await req.formData();
    const parsed = profileSchema.parse(Object.fromEntries(form));
    const newFile = form.get("photo");
    const hasNewPhoto = newFile instanceof File && newFile.size > 0;
    const uploaded = hasNewPhoto ? await uploadPhoto(newFile) : null;

    const supabase = getSupabase();
    const table = staff.role === "superadmin" ? "superadmins" : "admins";

    try {
      let currentQuery = supabase
        .from(table)
        .select("file_id")
        .eq("id", staff.id);
      if (staff.role === "admin") {
        currentQuery = currentQuery.eq("deleted", false);
      }

      const current = unwrapDb(await currentQuery.maybeSingle());
      if (!current) {
        throw new ApiError(404, "Profile not found");
      }

      const updateFields: Record<string, unknown> = {
        full_name: parsed.fullName,
        sur_name: parsed.surName,
        age: parsed.age,
        branch: parsed.branch,
        gender: parsed.gender,
        email: parsed.email,
        phone: parsed.phone,
        address: parsed.address,
      };
      if (uploaded) {
        updateFields.photo = uploaded.photo;
        updateFields.file_id = uploaded.fileId;
      }

      let updateQuery = supabase
        .from(table)
        .update(updateFields)
        .eq("id", staff.id);
      if (staff.role === "admin") {
        updateQuery = updateQuery.eq("deleted", false);
      }

      unwrapDb(await updateQuery);

      unwrapDb(
        await supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: formatPersonName(parsed) || staff.username,
          action: "Edit My Profile",
          target_id: staff.id,
          target_label: staff.username,
        }),
      );

      if (hasNewPhoto && current.file_id) {
        await deletePhoto(current.file_id);
      }

      return jsonOk(null);
    } catch (err) {
      if (uploaded?.fileId) await deletePhoto(uploaded.fileId);
      throw err;
    }
  } catch (err) {
    return jsonError(err);
  }
}
