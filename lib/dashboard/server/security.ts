import { createHash } from "node:crypto";
import { NextRequest } from "next/server";
import { SignJWT, jwtVerify } from "jose";
import { ApiError, callRpc, getSupabase, unwrapDb } from "./supabase";
import type { StaffRole, StaffUser } from "@/lib/dashboard/types";

/**
 * Authenticated staff context returned by `requireStaff()`.
 */
export interface AuthenticatedStaff extends StaffUser {
  sid: string;
}

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET must be set and at least 32 characters long.");
  }
  return new TextEncoder().encode(secret);
}

/**
 * Signs a 4-hour HS256 JWT containing the server-side session ID.
 */
export async function signSessionToken(sessionId: string): Promise<string> {
  return new SignJWT({ sid: sessionId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("4h")
    .sign(getJwtSecret());
}

/**
 * Extracts the best available client IP address from proxy headers for rate limiting.
 */
function getClientIp(req: NextRequest): string {
  const candidates = [
    req.headers.get("x-vercel-forwarded-for"),
    req.headers.get("cf-connecting-ip"),
    req.headers.get("x-forwarded-for")?.split(",")[0],
    req.headers.get("x-real-ip"),
  ];
  for (const ip of candidates) {
    const clean = ip?.trim();
    if (clean) return clean;
  }
  return process.env.NODE_ENV === "production" ? "unknown" : "local";
}

/**
 * Enforces fixed-window per-IP rate limiting via Supabase RPC `check_rate_limit`.
 */
export async function enforceRateLimit(
  req: NextRequest,
  scope: string,
  maxHits: number,
  windowSeconds: number,
): Promise<void> {
  const ip = getClientIp(req);
  const key = createHash("sha256").update(`${scope}:${ip}`).digest("hex");
  const bucket = Math.floor(Date.now() / 1000 / windowSeconds);

  const hits = await callRpc<number>("check_rate_limit", {
    p_key: key,
    p_bucket: bucket,
  });

  if (hits > maxHits) {
    throw new ApiError(429, "Too many requests. Try later.");
  }
}

function getAllowedOrigins(): string[] {
  const raw = [process.env.APP_ORIGIN, process.env.VERIFY_ORIGIN]
    .filter(Boolean)
    .join(",");
  return raw
    .split(",")
    .map((item) => item.trim().replace(/\/+$/, ""))
    .filter(Boolean);
}

/**
 * Validates `Origin` / `Referer` on state-changing requests against `APP_ORIGIN`
 * (and optional `VERIFY_ORIGIN`, supporting comma-separated origins for multi-domain setups).
 */
export function verifyRequestOrigin(req: NextRequest): void {
  const allowedOrigins = getAllowedOrigins();
  if (req.method === "GET" || allowedOrigins.length === 0) return;

  const originHeader = req.headers.get("origin");
  const refererHeader = req.headers.get("referer");
  let requestOrigin = originHeader;

  if (!requestOrigin && refererHeader) {
    try {
      requestOrigin = new URL(refererHeader).origin;
    } catch {
      requestOrigin = null;
    }
  }

  const isLocalDev =
    process.env.NODE_ENV !== "production" &&
    (!requestOrigin ||
      requestOrigin.startsWith("http://localhost:") ||
      requestOrigin.startsWith("http://127.0.0.1:"));

  if (isLocalDev) return;

  const normalized = requestOrigin?.replace(/\/+$/, "");
  if (!normalized || !allowedOrigins.includes(normalized)) {
    throw new ApiError(403, "Invalid origin");
  }
}

/**
 * Verifies the `khf_session` cookie and checks active session + staff account via Supabase HTTP APIs.
 * Automatically rejects expired sessions, disabled accounts, and soft-deleted admins.
 */
export async function requireStaff(
  req: NextRequest,
  superOnly = false,
): Promise<AuthenticatedStaff> {
  let sid: unknown;
  try {
    const verified = await jwtVerify(
      req.cookies.get("khf_session")?.value || "",
      getJwtSecret(),
      { algorithms: ["HS256"] },
    );
    sid = verified.payload.sid;
  } catch {
    throw new ApiError(401, "Session expired");
  }

  if (typeof sid !== "string" || !sid) {
    throw new ApiError(401, "Session expired");
  }

  const supabase = getSupabase();
  const session = unwrapDb(
    await supabase
      .from("sessions")
      .select("id, actor, role, expires")
      .eq("id", sid)
      .gt("expires", new Date().toISOString())
      .maybeSingle(),
  );

  if (!session) {
    throw new ApiError(401, "Session expired");
  }

  const role = session.role as StaffRole;
  const table = role === "superadmin" ? "superadmins" : "admins";

  let query = supabase
    .from(table)
    .select(
      "id, username, full_name, sur_name, age, branch, gender, email, phone, address, photo, file_id, enabled",
    )
    .eq("id", session.actor);

  if (role === "admin") {
    query = query.eq("deleted", false);
  }

  const actor = unwrapDb(await query.maybeSingle());

  if (!actor?.enabled) {
    throw new ApiError(401, "Access disabled");
  }

  if (superOnly && role !== "superadmin") {
    throw new ApiError(403, "Access denied");
  }

  return {
    id: actor.id,
    username: actor.username,
    role,
    sid,
    expires: session.expires,
    profile: {
      fullName: actor.full_name || "",
      surName: actor.sur_name || "",
      age: actor.age ?? "",
      branch: actor.branch || "",
      gender: actor.gender || "",
      email: actor.email || "",
      phone: actor.phone || "",
      address: actor.address || "",
      photo: actor.photo || "",
      fileId: actor.file_id || "",
    },
  };
}
