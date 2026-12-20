import { NextRequest } from "next/server";
import { z } from "zod";
import { ApiError, getSupabase, unwrapDb } from "@/lib/dashboard/server/supabase";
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
 * POST /api/requests/[id]/edit
 * Updates an unapproved member request using optimistic version locking.
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    verifyRequestOrigin(req);
    const staff = await requireStaff(req);
    await enforceRateLimit(req, "write", 60, 60);

    const { id } = await params;
    const contentType = req.headers.get("content-type") || "";
    let raw: Record<string, any> = {};
    let newPhoto: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      raw = Object.fromEntries(form);
      const photoEntry = form.get("photo");
      if (photoEntry instanceof File && photoEntry.size > 0) {
        newPhoto = photoEntry;
      }
    } else {
      raw = await req.json();
    }

    const parsed = memberSchema.parse(raw);
    const version = z.coerce.number().int().parse(raw.version);
    const uploaded = newPhoto ? await uploadPhoto(newPhoto) : null;
    const actorName = formatPersonName(staff.profile) || staff.username;
    const supabase = getSupabase();

    try {
      const existing = unwrapDb(
        await supabase
          .from("card_requests")
          .select("id, status, version, file_id")
          .eq("id", id)
          .maybeSingle(),
      );

      if (!existing) {
        throw new ApiError(404, "Request not found");
      }
      if (existing.status === "approved") {
        throw new ApiError(409, "Approved requests cannot be edited");
      }
      if (staff.role !== "superadmin" && existing.status !== "pending") {
        throw new ApiError(
          403,
          "Admins can only edit requests while in pending status",
        );
      }
      if (existing.version !== version) {
        throw new ApiError(
          409,
          "Request changed by another user. Refresh and try again.",
        );
      }

      const updateFields: Record<string, unknown> = {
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
        version: existing.version + 1,
      };
      if (uploaded) {
        updateFields.photo = uploaded.photo;
        updateFields.file_id = uploaded.fileId;
      }

      // Optimistic lock check on update ensures concurrent edits never silently overwrite
      const updated = unwrapDb(
        await supabase
          .from("card_requests")
          .update(updateFields)
          .eq("id", id)
          .eq("version", version)
          .select("id")
          .maybeSingle(),
      );

      if (!updated) {
        throw new ApiError(
          409,
          "Request changed by another user. Refresh and try again.",
        );
      }

      await Promise.all([
        supabase.from("request_history").insert({
          request_id: id,
          actor: staff.username,
          action: "Edit Member Request",
          reason: "",
        }),
        supabase.from("activity_logs").insert({
          actor_username: staff.username,
          actor_name: actorName,
          action: "Edit Member Request",
          target_id: id,
          target_label: `${parsed.fullName} ${parsed.surName}`,
        }),
      ]);

      if (uploaded && existing.file_id) {
        await deletePhoto(existing.file_id);
      }

      return jsonOk(updated);
    } catch (err) {
      if (uploaded?.fileId) await deletePhoto(uploaded.fileId);
      throw err;
    }
  } catch (err) {
    return jsonError(err);
  }
}
