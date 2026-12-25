"use client";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { uploadImage } from "@/lib/upload";
import { call, card, field, taka } from "@/lib/customer";

type Category = { _id: string; name: string; pricePerKg: number };
type Area = { _id: string; name: string };
type Item = { key: number; categoryId: string; weight: string; description: string; photo?: File };
const SLOTS = ["9:00 AM - 11:00 AM", "11:00 AM - 1:00 PM", "2:00 PM - 4:00 PM", "4:00 PM - 6:00 PM"];
const STEPS = ["Waste items", "Pickup details", "Review"];
const blank = (key: number): Item => ({ key, categoryId: "", weight: "", description: "" });

export default function RequestPickup() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [areas, setAreas] = useState<Area[]>([]);
  const [step, setStep] = useState(0);
  const [items, setItems] = useState<Item[]>([blank(0)]);
  const [info, setInfo] = useState({ areaId: "", address: "", phone: "", date: "", slot: SLOTS[0], instructions: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    Promise.all([call("/api/categories"), call("/api/areas")])
      .then(([c, a]) => { setCategories(c.data); setAreas(a.data); })
      .catch((e) => toast.error(e.message));
  }, []);

  const update = (key: number, patch: Partial<Item>) => setItems(items.map((i) => (i.key === key ? { ...i, ...patch } : i)));
  const set = (k: keyof typeof info) => ({ value: info[k], onChange: (e: { target: { value: string } }) => setInfo({ ...info, [k]: e.target.value }) });
  const category = (id: string) => categories.find((c) => c._id === id);
  const estimate = items.reduce((n, i) => n + (category(i.categoryId)?.pricePerKg ?? 0) * Number(i.weight || 0), 0);

  function pickPhoto(key: number, input: HTMLInputElement) {
    const photo = input.files?.[0];
    if (photo && photo.size > 4 * 1024 * 1024) { input.value = ""; return void toast.error("Image must be 4 MB or smaller"); }
    update(key, { photo });
  }

  // প্রতি ধাপে ব্রাউজারের নিজস্ব validation পাস করলে তবেই পরের ধাপ
  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (step < 2) return setStep(step + 1);
    setBusy(true);
    try {
      const payload = await Promise.all(items.map(async (i) => ({
        categoryId: i.categoryId,
        estimatedWeight: Number(i.weight),
        description: i.description.trim(),
        image: i.photo ? await uploadImage(i.photo) : undefined,
      })));
      await call("/api/requests", {
        method: "POST",
        body: JSON.stringify({
          items: payload,
          areaId: info.areaId,
          pickupAddress: info.address.trim(),
          preferredDate: info.date,
          preferredTimeSlot: info.slot,
          instructions: info.instructions.trim(),
          customerPhone: info.phone.trim() || undefined,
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
    <form onSubmit={onSubmit} className={`${card} grid gap-4`}>
      <h1 className="text-2xl font-bold">Request a pickup</h1>
      <ol className="flex flex-wrap gap-2 text-sm">
        {STEPS.map((s, n) => (
          <li key={s} aria-current={n === step ? "step" : undefined} className={`rounded-full px-3 py-1 ${n === step ? "bg-lime font-bold text-forest" : "bg-accent"}`}>{n + 1}. {s}</li>
        ))}
      </ol>

      {step === 0 && (
        <>
          {items.map((item, n) => (
            <fieldset key={item.key} className="grid gap-2 rounded-xl border border-border p-3">
              <legend className="px-1 text-sm font-semibold">Item {n + 1}</legend>
              <div className="flex gap-2">
                <select required aria-label="Category" className={`${field} min-w-0 flex-1`} value={item.categoryId} onChange={(e) => update(item.key, { categoryId: e.target.value })}>
                  <option value="">Select category</option>
                  {categories.map((c) => <option key={c._id} value={c._id}>{c.name} ({taka(c.pricePerKg)}/kg)</option>)}
                </select>
                <input required type="number" min="0.1" max="1000" step="0.1" placeholder="kg" aria-label="Weight in kg" className={`${field} w-24!`} value={item.weight} onChange={(e) => update(item.key, { weight: e.target.value })} />
              </div>
              <textarea maxLength={300} placeholder="Description (optional)" aria-label="Description" className={`${field} h-20 py-2`} value={item.description} onChange={(e) => update(item.key, { description: e.target.value })} />
              <label className="text-sm">Photo (optional, max 4 MB){item.photo && `: ${item.photo.name}`}
                <input type="file" accept="image/jpeg,image/png,image/webp" className="mt-1 block max-w-full" onChange={(e) => pickPhoto(item.key, e.target)} />
              </label>
              {items.length > 1 && <Button type="button" variant="outline" onClick={() => setItems(items.filter((i) => i.key !== item.key))}>Remove item</Button>}
            </fieldset>
          ))}
          {items.length < 10 && <Button type="button" variant="outline" onClick={() => setItems([...items, blank(Date.now())])}>+ Add item</Button>}
        </>
      )}

      {step === 1 && (
        <>
          <select required aria-label="Area" className={field} {...set("areaId")}>
            <option value="">Select area</option>
            {areas.map((a) => <option key={a._id} value={a._id}>{a.name}</option>)}
          </select>
          <input required minLength={5} maxLength={250} placeholder="Pickup address" aria-label="Pickup address" className={field} {...set("address")} />
          <input type="tel" minLength={6} maxLength={20} placeholder="Phone number" aria-label="Phone number" className={field} {...set("phone")} />
          <div className="grid gap-4 sm:grid-cols-2">
            <input required type="date" min={new Date().toLocaleDateString("en-CA")} aria-label="Preferred date" className={field} {...set("date")} />
            <select required aria-label="Time slot" className={field} {...set("slot")}>{SLOTS.map((s) => <option key={s}>{s}</option>)}</select>
          </div>
          <textarea maxLength={500} placeholder="Instructions (optional)" aria-label="Instructions" className={`${field} h-24 py-2`} {...set("instructions")} />
        </>
      )}

      {step === 2 && (
        <div className="grid gap-2 text-sm">
          {items.map((i) => (
            <p key={i.key}>
              <b>{category(i.categoryId)?.name}</b>: {i.weight} kg{i.description && `, ${i.description}`}{i.photo && `, photo: ${i.photo.name}`}
            </p>
          ))}
          <p>Address: {info.address}, {areas.find((a) => a._id === info.areaId)?.name}</p>
          <p>Date: {info.date}, {info.slot}</p>
          <p>Phone: {info.phone || "Not given"}</p>
          <p>Instructions: {info.instructions || "None"}</p>
        </div>
      )}

      <p className="font-semibold">Estimated fee: {taka(estimate)}</p>
      <div className="flex justify-between gap-3">
        <Button type="button" variant="outline" className="h-11 rounded-full" disabled={step === 0 || busy} onClick={() => setStep(step - 1)}>Back</Button>
        <Button type="submit" className="h-11 rounded-full" disabled={busy}>{busy ? "Submitting…" : step < 2 ? "Next" : "Submit request"}</Button>
      </div>
    </form>
  );
}