"use client";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { uploadImage } from "@/lib/upload";
import { call, card, field, taka } from "@/lib/customer";

type Category = { _id: string; name: string; pricePerKg: number };
type Area = { _id: string; name: string };
const SLOTS = ["9:00 AM - 11:00 AM", "11:00 AM - 1:00 PM", "2:00 PM - 4:00 PM", "4:00 PM - 6:00 PM"];

export default function RequestPickup() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [areas, setAreas] = useState<Area[]>([]);
  const [items, setItems] = useState([{ categoryId: "", weight: "" }]);
  const [photo, setPhoto] = useState<File>();
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    Promise.all([call("/api/categories"), call("/api/areas")])
      .then(([c, a]) => { setCategories(c.data); setAreas(a.data); })
      .catch((e) => toast.error(e.message));
  }, []);

  const update = (i: number, patch: Partial<(typeof items)[number]>) =>
    setItems(items.map((item, n) => (n === i ? { ...item, ...patch } : item)));
  const estimate = items.reduce(
    (sum, i) => sum + (categories.find((c) => c._id === i.categoryId)?.pricePerKg ?? 0) * Number(i.weight || 0), 0);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (k: string) => String(form.get(k) ?? "").trim();
    setBusy(true);
    try {
      const image = photo ? await uploadImage(photo) : undefined;
      await call("/api/requests", {
        method: "POST",
        body: JSON.stringify({
          items: items.map((i, n) => ({ categoryId: i.categoryId, estimatedWeight: Number(i.weight), image: n === 0 ? image : undefined })),
          areaId: text("areaId"),
          pickupAddress: text("address"),
          preferredDate: text("date"),
          preferredTimeSlot: text("slot"),
          instructions: text("instructions"),
          customerPhone: text("phone") || undefined,
        }),
      });
      toast.success("Pickup request created");
      router.push("/dashboard/requests");
    } catch (err) {
      toast.error((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className={`${card} grid gap-4`}>
      <h1 className="text-2xl font-bold">Request a pickup</h1>
      {items.map((item, i) => (
        <div key={i} className="flex flex-wrap gap-2">
          <select required aria-label="Category" className={`${field} flex-1`} value={item.categoryId} onChange={(e) => update(i, { categoryId: e.target.value })}>
            <option value="">Select category</option>
            {categories.map((c) => <option key={c._id} value={c._id}>{c.name} ({taka(c.pricePerKg)}/kg)</option>)}
          </select>
          <input required aria-label="Weight in kg" type="number" min="0.1" step="0.1" placeholder="kg" className={`${field} !w-28`} value={item.weight} onChange={(e) => update(i, { weight: e.target.value })} />
          {items.length > 1 && <Button type="button" variant="outline" onClick={() => setItems(items.filter((_, n) => n !== i))}>Remove</Button>}
        </div>
      ))}
      {items.length < 10 && <Button type="button" variant="outline" onClick={() => setItems([...items, { categoryId: "", weight: "" }])}>+ Add item</Button>}
      <select required name="areaId" aria-label="Area" className={field}>
        <option value="">Select area</option>
        {areas.map((a) => <option key={a._id} value={a._id}>{a.name}</option>)}
      </select>
      <input required minLength={5} name="address" placeholder="Pickup address" className={field} />
      <input name="phone" type="tel" minLength={6} placeholder="Phone number" className={field} />
      <div className="grid gap-4 sm:grid-cols-2">
        <input required name="date" type="date" aria-label="Preferred date" min={new Date().toLocaleDateString("en-CA")} className={field} />
        <select required name="slot" aria-label="Time slot" className={field}>{SLOTS.map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      <textarea name="instructions" maxLength={500} placeholder="Instructions (optional)" className={`${field} h-24 py-2`} />
      <label className="text-sm">Photo (optional, max 4 MB)
        <input type="file" accept="image/jpeg,image/png,image/webp" className="mt-1 block" onChange={(e) => setPhoto(e.target.files?.[0])} />
      </label>
      <p className="font-semibold">Estimated fee: {taka(estimate)}</p>
      <Button type="submit" disabled={busy} className="h-11 rounded-full">{busy ? "Submitting…" : "Submit request"}</Button>
    </form>
  );
}
