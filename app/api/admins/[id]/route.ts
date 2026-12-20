import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { ApiError, getSupabase, unwrapDb } from "@/lib/dashboard/server/supabase";
import {
  enforceRateLimit,
  requireStaff,
  verifyRequestOrigin,
} from "@/lib/dashboard/server/security";
import { staffSchema } from "@/lib/dashboard/server/validation";
import { deletePhoto, uploadPhoto } from "@/lib/dashboard/server/imagekit";
import { ensureUsernameAvailable } from "@/lib/dashboard/server/admin-helpers";
import { formatPersonName, jsonError, jsonOk } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

/**
 * POST /api/admins/[id]
 * Updates an existing branch admin profile and invalidates their active sessions (superadmin only).
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    verifyRequestOrigin(req);
    const staff = await requireStaff(req, true);
    await enforceRateLimit(req, "write", 60, 60);

    const { id } = await params;
    const form = await req.formData();
    const raw = Object.fromEntries(form);
    if (!raw.password) delete raw.password;

    const parsed = staffSchema.parse(raw);
    await ensureUsernameAvailable(parsed.username, id);

    const newFile = form.get("photo");
    const hasNewPhoto = newFile instanceof File && newFile.size > 0;
    const uploaded = hasNewPhoto ? await uploadPhoto(newFile) : null;
    const passwordHash = parsed.password
      ? await bcrypt.hash(parsed.password, 12)
      : null;

    const actorName = formatPersonName(staff.profile) || staff.username;
    const supabase = getSupabase();

    try {
      const current = unwrapDb(
        await supabase
          .from("admins")
          .select("file_id")
          .eq("id", id)
          .eq("deleted", false)
          .maybeSingle(),
      );

      if (!current) {
        throw new ApiError(404, "Admin not found");
      }

      const updateFields: Record<string, unknown> = {
        username: parsed.username,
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
      if (passwordHash) {
        updateFields.password_hash = passwordHash;
      }

      unwrapDb(
        await supabase
          .from("admins")
          .update(updateFields)
          .eq("id", id)
          .eq("deleted", false),
      );

      await Promise.all([
        supabase.from("sessions").delete().eq("actor", id),
        supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: actorName,
          action: "Edit Admin Profile",
          target_id: id,
          target_label: `${parsed.fullName} ${parsed.surName} (${parsed.username})`,
        }),
      ]);

      if (uploaded && current.file_id) {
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
