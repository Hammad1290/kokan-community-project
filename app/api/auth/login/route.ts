import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { ApiError, getSupabase, unwrapDb, unwrapSingle } from "@/lib/dashboard/server/supabase";
import {
  enforceRateLimit,
  signSessionToken,
  verifyRequestOrigin,
} from "@/lib/dashboard/server/security";
import { jsonError, jsonOk } from "@/lib/dashboard/server/mappers";

export const runtime = "nodejs";

const loginSchema = z.object({
  username: z.string().trim().min(1).max(60),
  password: z.string().min(1).max(72),
});

/**
 * POST /api/auth/login
 * Authenticates superadmin or active branch admin via Supabase HTTP APIs
 * and sets an HttpOnly HS256 session cookie (`khf_session`).
 */
export async function POST(req: NextRequest) {
  try {
    verifyRequestOrigin(req);
    await enforceRateLimit(req, "login", 10, 900);

    const body = loginSchema.parse(await req.json());
    const escapedUsername = body.username.replace(/[%_\\]/g, "\\$&");
    const supabase = getSupabase();

    // Query both staff tables in parallel over Supabase HTTP APIs
    const [superRes, adminRes] = await Promise.all([
      supabase
        .from("superadmins")
        .select("id, username, password_hash, enabled")
        .ilike("username", escapedUsername)
        .limit(5),
      supabase
        .from("admins")
        .select("id, username, password_hash, enabled")
        .ilike("username", escapedUsername)
        .eq("deleted", false)
        .limit(5),
    ]);

    const superRows = unwrapDb(superRes) || [];
    const adminRows = unwrapDb(adminRes) || [];

    const lowerTarget = body.username.toLowerCase();
    const superMatch = superRows.find(
      (r) => r.username.toLowerCase() === lowerTarget,
    );
    const adminMatch = adminRows.find(
      (r) => r.username.toLowerCase() === lowerTarget,
    );

    const actor = superMatch
      ? { ...superMatch, role: "superadmin" as const }
      : adminMatch
        ? { ...adminMatch, role: "admin" as const }
        : null;

    if (
      !actor?.enabled ||
      !(await bcrypt.compare(body.password, actor.password_hash))
    ) {
      throw new ApiError(401, "Invalid credentials");
    }

    const expiresAt = new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString();

    // Create new session and clean up expired sessions in parallel
    const [insertRes] = await Promise.all([
      supabase
        .from("sessions")
        .insert({
          actor: actor.id,
          role: actor.role,
          expires: expiresAt,
        })
        .select("id")
        .single(),
      supabase
        .from("sessions")
        .delete()
        .lt("expires", new Date().toISOString()),
    ]);

    const session = unwrapSingle(insertRes);
    const res = jsonOk({ role: actor.role });

    res.cookies.set("khf_session", await signSessionToken(session.id), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 14400,
    });

    return res;
  } catch (err) {
    return jsonError(err);
  }
}
