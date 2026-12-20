import { createClient, SupabaseClient } from "@supabase/supabase-js";

/**
 * Custom application error carrying an HTTP status code and user-safe message.
 */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

const globalCache = globalThis as unknown as {
  khfSupabaseV2?: SupabaseClient;
};

/**
 * Returns the singleton Supabase HTTP client configured with `SUPABASE_SERVICE_ROLE_KEY`.
 * All queries go through Supabase's HTTPS Data API (`/rest/v1/*`) — no TCP connection pooler.
 */
export function getSupabase(): SupabaseClient {
  if (globalCache.khfSupabaseV2) {
    return globalCache.khfSupabaseV2;
  }

  const rawUrl = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!rawUrl || !serviceRoleKey) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variable.",
    );
  }

  // Normalize to scheme + host (strips accidental `/rest/v1` or trailing paths)
  const url = new URL(rawUrl).origin;

  globalCache.khfSupabaseV2 = createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  return globalCache.khfSupabaseV2;
}

/**
 * Executes a PostgreSQL RPC function over Supabase HTTP (`/rest/v1/rpc/<fnName>`).
 * Converts `KHF_ERR:<status>:<message>` SQL errors into `ApiError`.
 */
export async function callRpc<T = any>(
  fnName: string,
  params?: Record<string, unknown>,
): Promise<T> {
  const supabase = getSupabase();
  const { data, error } = await supabase.rpc(fnName, params ?? {});

  if (error) {
    const match = (error.message || "").match(/^KHF_ERR:(\d{3}):(.*)$/);
    if (match) {
      throw new ApiError(Number(match[1]), match[2].trim());
    }
    throw new Error(`Supabase RPC (${fnName}) failed: ${error.message}`);
  }

  return data as T;
}

/**
 * Unwraps a Supabase `.from(...)` query response and throws a clear error on failure.
 */
export function unwrapDb<T>(result: {
  data: T;
  error: { message: string } | null;
}): T {
  if (result.error) {
    throw new Error(`Supabase query failed: ${result.error.message}`);
  }
  return result.data;
}

/**
 * Unwraps a `.single()` Supabase query and guarantees a non-null row.
 */
export function unwrapSingle<T>(result: {
  data: T;
  error: { message: string } | null;
}): NonNullable<T> {
  if (result.error) {
    throw new Error(`Supabase query failed: ${result.error.message}`);
  }
  if (result.data === null || result.data === undefined) {
    throw new Error("Supabase query returned no row.");
  }
  return result.data as NonNullable<T>;
}
