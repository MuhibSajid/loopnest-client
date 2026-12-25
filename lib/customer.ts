import { apiFetch } from "./api";

export type Pickup = {
  _id: string; requestNo: string; status: string; paymentStatus: string;
  estimatedFee: number; finalFee?: number; areaName: string; preferredDate: string;
  items: { categoryName: string; estimatedWeight: number; actualWeight?: number }[];
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function call<T = any>(path: string, init?: RequestInit): Promise<T> {
  const res = await apiFetch(path, init);
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.details?.[0]?.message ?? body?.message ?? "Request failed");
  return body as T;
}

export const taka = (n = 0) => `৳${n.toFixed(2)}`;
export const card = "rounded-2xl border border-border bg-card p-5";
export const field = "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm";
