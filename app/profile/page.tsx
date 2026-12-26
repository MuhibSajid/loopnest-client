"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { call, card, field } from "@/lib/customer";
import { uploadImage } from "@/lib/upload";
import { ChangePassword } from "./change-password";

type Profile = { name: string; email: string; role?: string; phone?: string; address?: string; image?: string };

export default function ProfilePage() {
  const { refetch } = useSession();
  const [profile, setProfile] = useState<Profile>();
  const [photo, setPhoto] = useState<{ file: File; url: string }>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    call<{ data: Profile }>("/api/profile").then((r) => setProfile(r.data)).catch((e) => setError(e.message));
  }, []);

  function pick(file?: File) {
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) return void toast.error("Photo must be 4 MB or smaller");
    setPhoto({ file, url: URL.createObjectURL(file) });
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    setBusy(true);
    try {
      const image = photo ? await uploadImage(photo.file) : undefined;
      const r = await call<{ data: Profile }>("/api/profile", {
        method: "PATCH",
        // ফাঁকা phone সার্ভার গ্রহণ করে না, তাই পাঠানো হয় না
        body: JSON.stringify({ name: text("name"), phone: text("phone") || undefined, address: text("address"), image }),
      });
      setProfile(r.data);
      setPhoto(undefined);
      await refetch(); // navbar-এর নাম আপডেট
      toast.success("Profile saved");
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (error) return <p className="mt-4 text-destructive">{error}</p>;
  if (!profile) return <LoadingScreen fullScreen={false} />;
  const picture = photo?.url ?? profile.image;

  return (
    <>
    <form onSubmit={submit} className={`${card} mt-4 grid gap-4`}>
      <div className="flex items-center gap-4">
        {picture ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={picture} alt="Profile photo" className="size-20 rounded-full object-cover" />
        ) : (
          <span aria-hidden="true" className="grid size-20 place-items-center rounded-full bg-accent text-2xl font-bold">
            {profile.name.charAt(0).toUpperCase()}
          </span>
        )}
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-bold">{profile.name}</h1>
          <p className="truncate text-sm text-muted-foreground">{profile.email}</p>
          <p className="text-sm font-semibold capitalize">{profile.role ?? "customer"}</p>
        </div>
      </div>

      <label className="grid gap-1 text-sm font-semibold">
        Change photo (JPG, PNG or WebP, max 4 MB)
        <input type="file" accept="image/jpeg,image/png,image/webp" className="font-normal" onChange={(e) => pick(e.target.files?.[0])} />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Name
        <input name="name" required minLength={2} maxLength={60} defaultValue={profile.name} className={field} />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Phone
        <input name="phone" type="tel" required={Boolean(profile.phone)} minLength={6} maxLength={20} defaultValue={profile.phone ?? ""} className={field} />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Address
        <textarea name="address" maxLength={250} defaultValue={profile.address ?? ""} className={`${field} h-24 py-2`} />
      </label>

      <Button type="submit" disabled={busy} className="h-11 rounded-full">{busy ? "Saving…" : "Save changes"}</Button>
    </form>
    <ChangePassword />
    </>
  );
}