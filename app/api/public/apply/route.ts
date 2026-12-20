import { NextRequest } from "next/server";
import { z } from "zod";
import { ApiError, getSupabase, unwrapDb } from "@/lib/dashboard/server/supabase";
import { enforceRateLimit, verifyRequestOrigin } from "@/lib/dashboard/server/security";
import { memberSchema } from "@/lib/dashboard/server/validation";
import { deletePhoto, uploadPhoto } from "@/lib/dashboard/server/imagekit";
import { jsonError, jsonOk } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

/**
 * POST /api/public/apply
 * Accepts a public membership card application with idempotent `submissionKey`
 * and uploads the applicant photo privately to ImageKit.
 */
export async function POST(req: NextRequest) {
  try {
    verifyRequestOrigin(req);
    await enforceRateLimit(req, "apply", 10, 3600);

    const form = await req.formData();
    if (form.get("website")) {
      throw new ApiError(400, "Invalid submission");
    }

    const parsed = memberSchema.parse(Object.fromEntries(form));
    const submissionKey = z.string().uuid().parse(form.get("submissionKey"));

    const supabase = getSupabase();
    const [settingsRes, existingRes] = await Promise.all([
      supabase
        .from("settings")
        .select("allow_public_applications")
        .eq("id", 1)
        .maybeSingle(),
      supabase
        .from("card_requests")
        .select("id")
        .eq("submission_key", submissionKey)
        .maybeSingle(),
    ]);

    const settings = unwrapDb(settingsRes);
    if (settings && settings.allow_public_applications === false) {
      throw new ApiError(
        403,
        "Public applications are currently paused by administration.",
      );
    }

    const existing = unwrapDb(existingRes);
    if (existing) {
      return jsonOk(existing);
    }

    const image = await uploadPhoto(form.get("photo"));
    try {
      const inserted = unwrapDb(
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
            not_a_member: false,
            photo: image.photo,
            file_id: image.fileId,
            submitted_by: "Public Form",
            submission_key: submissionKey,
          })
          .select("id")
          .single(),
      );
      return jsonOk(inserted);
    } catch (err) {
      await deletePhoto(image.fileId);
      throw err;
    }
  } catch (err) {
    return jsonError(err);
  }
}
