/**
 * Client-side API helper for calling `/api/...` Next.js Route Handlers.
 * Automatically redirects to `/login` when a protected dashboard call returns 401.
 */
export async function callApi<T = any>(
  path: string,
  method: "GET" | "POST" = "GET",
  body?: unknown,
): Promise<T> {
  const cleanPath = path.startsWith("/") ? path : `/api/${path}`;

  const response = await fetch(cleanPath, {
    method,
    credentials: "same-origin",
    headers:
      body instanceof FormData ? {} : { "Content-Type": "application/json" },
    body:
      body === undefined
        ? undefined
        : body instanceof FormData
          ? body
          : JSON.stringify(body),
    cache: "no-store",
  });

  const json = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (
      response.status === 401 &&
      typeof window !== "undefined" &&
      location.pathname.startsWith("/dashboard")
    ) {
      location.assign("/login");
    }
    throw new Error(json?.message || "Request failed");
  }

  return json?.data as T;
}
