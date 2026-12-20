import { NextRequest } from "next/server";
import { z } from "zod";
import { ApiError, getSupabase, unwrapDb } from "@/lib/dashboard/server/supabase";
import { enforceRateLimit, verifyRequestOrigin } from "@/lib/dashboard/server/security";
import { getImageKitSigner, signPhotoUrl } from "@/lib/dashboard/server/imagekit";
import { jsonError, jsonOk } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

const cardNumberSchema = z
  .string()
  .regex(
    /^[A-Z0-9]{2,8}-[0-9]{9}$/i,
    "Enter a valid card number (e.g. KCP-123456789)",
  );

/**
 * POST /api/public/verify
 * Validates an issued membership card number and returns a 5-minute verification certificate payload.
 */
export async function POST(req: NextRequest) {
  try {
    verifyRequestOrigin(req);
    await enforceRateLimit(req, "verify", 20, 60);

    const body = await req.json();
    const rawNumber = String(body?.number || "").trim().toUpperCase();
    const parsed = cardNumberSchema.safeParse(rawNumber);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues[0]?.message || "Invalid card number format",
      );
    }

    const supabase = getSupabase();
    const card = unwrapDb(
      await supabase
        .from("membership_cards")
        .select(
          "number, issued_at, expiry, blocked, members!inner(full_name, sur_name, age, branch, gender, blood_group, not_a_member, photo, deleted)",
        )
        .ilike("number", parsed.data)
        .maybeSingle(),
    ) as any;

    const member = card?.members;
    if (!card || !member || member.deleted) {
      throw new ApiError(
        404,
        "No active membership record matches this card number.",
      );
    }

    if (card.blocked) {
      throw new ApiError(
        403,
        "This membership card has been blocked by administration.",
      );
    }

    if (new Date(card.expiry).getTime() <= Date.now()) {
      throw new ApiError(
        403,
        "This membership card has expired and requires renewal.",
      );
    }

    const ik = getImageKitSigner();
    return jsonOk({
      number: card.number,
      issuedAt: card.issued_at,
      expiry: card.expiry,
      fullName: member.full_name,
      surName: member.sur_name,
      age: member.age,
      branch: member.branch,
      gender: member.gender,
      bloodGroup: member.blood_group,
      notAMember: Boolean(member.not_a_member),
      photo: signPhotoUrl(ik, member.photo),
      validUntil: Date.now() + 300000,
    });
  } catch (err) {
    return jsonError(err);
  }
}
