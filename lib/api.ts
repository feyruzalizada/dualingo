import { ApiError } from "./types";
import type { ApiResponse } from "./types";

export async function apiFetch<T>(
  url: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const json = await res.json();

  if (!res.ok) {
    throw new ApiError(res.status, json.error ?? "Something went wrong");
  }

  return json as ApiResponse<T>;
}
