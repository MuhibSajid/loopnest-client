// ফর্ম থেকে ব্যবহার: const url = await uploadImage(file);
export async function uploadImage(file: File): Promise<string> {
  const body = new FormData();
  body.append("image", file);
  const res = await fetch("/api/upload", { method: "POST", body });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.url) throw new Error(data?.message ?? "Upload failed");
  return data.url;
}
