import { authClient } from "./auth-client";

export async function apiFetch(path: string, init: RequestInit = {}) {
  const { data } = await authClient.token();
  const headers = new Headers(init.headers);
  if (data?.token) headers.set("Authorization", `Bearer ${data.token}`);
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  return fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, { ...init, headers });
}