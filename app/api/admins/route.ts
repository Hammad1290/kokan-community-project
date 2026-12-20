import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { ApiError, getSupabase, unwrapDb, unwrapSingle } from "@/lib/dashboard/server/supabase";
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
 * POST /api/admins
 * Creates a new branch admin account (superadmin only).
 */
export async function POST(req: NextRequest) {
  try {
    verifyRequestOrigin(req);
    const staff = await requireStaff(req, true);
    await enforceRateLimit(req, "write", 60, 60);

    const form = await req.formData();
    const raw = Object.fromEntries(form);
    if (!raw.password) delete raw.password;

    const parsed = staffSchema.parse(raw);
    if (!parsed.password) {
      throw new ApiError(400, "Password is required for new admin");
    }

    await ensureUsernameAvailable(parsed.username);

    const newFile = form.get("photo");
    const hasNewPhoto = newFile instanceof File && newFile.size > 0;
    const uploaded = hasNewPhoto ? await uploadPhoto(newFile) : null;
    const passwordHash = await bcrypt.hash(parsed.password, 12);
    const actorName = formatPersonName(staff.profile) || staff.username;
    const supabase = getSupabase();

    try {
      const inserted = unwrapSingle(
        await supabase
          .from("admins")
          .insert({
            username: parsed.username,
            password_hash: passwordHash,
            full_name: parsed.fullName,
            sur_name: parsed.surName,
            age: parsed.age,
            branch: parsed.branch,
            gender: parsed.gender,
            email: parsed.email,
            phone: parsed.phone,
            address: parsed.address,
            photo: uploaded?.photo || null,
            file_id: uploaded?.fileId || null,
          })
          .select("id")
          .single(),
      );

      unwrapDb(
        await supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: actorName,
          action: "Create Admin",
          target_id: inserted.id,
          target_label: `${parsed.fullName} ${parsed.surName} (${parsed.username})`,
        }),
      );

      return jsonOk(null);
    } catch (err) {
      if (uploaded?.fileId) await deletePhoto(uploaded.fileId);
      throw err;
    }
  } catch (err) {
    return jsonError(err);
  }
}
