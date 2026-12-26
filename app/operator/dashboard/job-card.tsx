"use client";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { uploadImage } from "@/lib/upload";
import { call, card, field, taka } from "@/lib/customer";

export type Job = {
  _id: string; requestNo: string; status: string; customerName: string; customerPhone?: string;
  pickupAddress: string; areaName: string; preferredDate: string; preferredTimeSlot: string;
  scheduledDate?: string; scheduledTimeSlot?: string; instructions?: string; finalFee?: number;
  items: { _id: string; categoryName: string; estimatedWeight: number; actualWeight?: number; processingStatus: string }[];
};
export type Center = { _id: string; name: string };

export function JobCard({ job, centers, reload }: { job: Job; centers: Center[]; reload: () => void }) {
  const [busy, setBusy] = useState(false);

  async function send(e: FormEvent<HTMLFormElement>, action: "schedule" | "collect" | "recycle") {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (k: string) => String(form.get(k) ?? "").trim();
    setBusy(true);
    try {
      let body: unknown;
      if (action === "schedule") {
        body = { scheduledDate: text("date"), scheduledTimeSlot: text("slot") };
      } else if (action === "collect") {
        const photo = form.get("photo") as File;
        body = {
          items: job.items.map((i) => ({ itemId: i._id, actualWeight: Number(text(`w-${i._id}`)) })),
          notes: text("notes"),
          proofImages: photo?.size ? [await uploadImage(photo)] : [],
        };
      } else {
        body = {
          items: job.items.filter((i) => i.processingStatus !== "PROCESSED").map((i) => ({
            itemId: i._id,
            recyclableWeight: Number(text(`r-${i._id}`)),
            nonRecyclableWeight: Number(text(`n-${i._id}`)),
            recyclingCenterId: text(`c-${i._id}`) || undefined,
            processingNotes: text(`p-${i._id}`),
          })),
        };
        const wrong = job.items.find((i) => i.processingStatus !== "PROCESSED" &&
          Math.abs(Number(text(`r-${i._id}`)) + Number(text(`n-${i._id}`)) - (i.actualWeight ?? 0)) > 0.001);
        if (wrong) throw new Error(`${wrong.categoryName}: recyclable + non-recyclable must equal ${wrong.actualWeight} kg`);
      }
      await call(`/api/operator/requests/${job._id}/${action}`, { method: "PATCH", body: JSON.stringify(body) });
      toast.success("Saved");
      reload();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function requestPayment() {
    setBusy(true);
    try {
      await call(`/api/operator/requests/${job._id}/request-payment`, { method: "PATCH" });
      toast.success("Sent for payment");
      reload();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const save = (label: string) => <Button type="submit" disabled={busy}>{busy ? "Saving…" : label}</Button>;

  return (
    <article className={`${card} grid gap-3`}>
      <p className="font-bold">{job.requestNo} <span className="ml-2 rounded-full bg-accent px-3 py-1 text-xs">{job.status.replaceAll("_", " ")}</span></p>
      <p className="text-sm">{job.customerName} {job.customerPhone} · {job.pickupAddress}, {job.areaName}</p>
      <p className="text-sm text-muted-foreground">
        {job.items.map((i) => `${i.categoryName} ${i.actualWeight ?? i.estimatedWeight} kg`).join(", ")} · Preferred {job.preferredDate.slice(0, 10)} {job.preferredTimeSlot}
        {job.scheduledDate && ` · Scheduled ${job.scheduledDate.slice(0, 10)} ${job.scheduledTimeSlot}`}
      </p>
      {job.instructions && <p className="text-sm">Note: {job.instructions}</p>}

      {["APPROVED", "SCHEDULED"].includes(job.status) && (
        <form onSubmit={(e) => send(e, "schedule")} className="flex flex-wrap gap-2">
          <input required name="date" type="date" aria-label="Date" min={new Date().toLocaleDateString("en-CA")} className={`${field} w-44!`} />
          <input required name="slot" aria-label="Time slot" defaultValue={job.preferredTimeSlot} className={`${field} w-56!`} />
          {save(job.status === "SCHEDULED" ? "Reschedule" : "Schedule")}
        </form>
      )}

      {job.status === "SCHEDULED" && (
        <form onSubmit={(e) => send(e, "collect")} className="grid gap-2 border-t border-border pt-3">
          {job.items.map((i) => (
            <label key={i._id} className="flex items-center gap-2 text-sm">{i.categoryName}
              <input required name={`w-${i._id}`} type="number" min="0" step="0.1" placeholder="Actual kg" className={`${field} w-32!`} />
            </label>
          ))}
          <input name="notes" maxLength={500} placeholder="Collection notes" className={field} />
          <label className="text-sm">Proof photo <input name="photo" type="file" accept="image/jpeg,image/png,image/webp" /></label>
          {save("Record collection")}
        </form>
      )}

      {job.status === "COLLECTED" && (
        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-3">
          {job.finalFee != null && <p className="text-sm font-semibold">Final fee {taka(job.finalFee)}</p>}
          <Button type="button" disabled={busy} onClick={requestPayment}>{busy ? "Sending…" : "Send for payment"}</Button>
        </div>
      )}

      {job.status === "PAID" && (
        <form onSubmit={(e) => send(e, "recycle")} className="grid gap-2 border-t border-border pt-3">
          {job.items.filter((i) => i.processingStatus !== "PROCESSED").map((i) => (
            <div key={i._id} className="flex flex-wrap items-center gap-2 text-sm">
              <span>{i.categoryName} ({i.actualWeight} kg)</span>
              <input required name={`r-${i._id}`} type="number" min="0" step="0.1" placeholder="Recyclable kg" className={`${field} w-36!`} />
              <input required name={`n-${i._id}`} type="number" min="0" step="0.1" placeholder="Non-recyclable kg" className={`${field} w-40!`} />
              <select name={`c-${i._id}`} aria-label="Recycling center" className={`${field} w-52!`}>
                <option value="">No center</option>
                {centers.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
              <input name={`p-${i._id}`} maxLength={300} aria-label="Processing notes" placeholder="Processing notes" className={field} />
            </div>
          ))}
          {save("Save recycling")}
        </form>
      )}
    </article>
  );
}