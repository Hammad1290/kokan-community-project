import { ApiError, getSupabase, unwrapDb } from "./supabase";

/**
 * Checks across both `superadmins` and `admins` tables that a username is not already taken.
 */
export async function ensureUsernameAvailable(
  username: string,
  excludeAdminId?: string,
): Promise<void> {
  const supabase = getSupabase();
  const escaped = username.replace(/[%_\\]/g, "\\$&");

  let adminQuery = supabase
    .from("admins")
    .select("id, username")
    .ilike("username", escaped)
    .limit(5);

  if (excludeAdminId) {
    adminQuery = adminQuery.neq("id", excludeAdminId);
  }

  const [superRes, adminRes] = await Promise.all([
    supabase
      .from("superadmins")
      .select("id, username")
      .ilike("username", escaped)
      .limit(5),
    adminQuery,
  ]);

  const lowerTarget = username.toLowerCase();
  const superTaken = (unwrapDb(superRes) || []).some(
    (r) => r.username.toLowerCase() === lowerTarget,
  );
  const adminTaken = (unwrapDb(adminRes) || []).some(
    (r) => r.username.toLowerCase() === lowerTarget,
  );

  if (superTaken || adminTaken) {
    throw new ApiError(409, "Username already exists");
  }
}
