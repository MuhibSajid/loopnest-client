"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PaymentBadge, StatusBadge } from "@/components/shared/status-badge";
import { StatusTimeline } from "@/components/shared/status-timeline";
import { call, card, taka } from "@/lib/customer";
import type { PaymentStatus, RequestStatus, TimelineEntry } from "@/lib/data";

type Detail = {
  _id: string; requestNo: string; status: RequestStatus; paymentStatus: PaymentStatus;
  pickupAddress: string; areaName: string; preferredDate: string; preferredTimeSlot: string;
  scheduledDate?: string; scheduledTimeSlot?: string; instructions?: string;
  operatorName?: string; rejectionReason?: string; collectionNotes?: string; collectionProofImages?: string[];
  estimatedFee: number; finalFee?: number; createdAt: string; collectedAt?: string; completedAt?: string;
  items: { _id: string; categoryName: string; pricePerKg: number; estimatedWeight: number; description?: string; image?: string; actualWeight?: number; recyclableWeight?: number; nonRecyclableWeight?: number }[];
};

const day = (d?: string) => (d ? new Date(d).toLocaleDateString("en-GB", { dateStyle: "medium" }) : "");
const FLOW: RequestStatus[] = ["REQUESTED", "APPROVED", "SCHEDULED", "COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED"];

function timeline(r: Detail): TimelineEntry[] {
  const at: Partial<Record<RequestStatus, string>> = {
    REQUESTED: day(r.createdAt), SCHEDULED: day(r.scheduledDate), COLLECTED: day(r.collectedAt), COMPLETED: day(r.completedAt),
  };
  if (r.status === "REJECTED" || r.status === "CANCELLED")
    return [{ status: "REQUESTED", at: at.REQUESTED! }, { status: r.status, at: "", note: r.rejectionReason }];
  return FLOW.slice(0, FLOW.indexOf(r.status) + 1).map((status) => ({ status, at: at[status] ?? "" }));
}

export default function RequestDetails() {
  const { id } = useParams<{ id: string }>();
  const [r, setR] = useState<Detail>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    call<{ data: Detail }>(`/api/requests/my/${id}`).then((x) => setR(x.data)).catch((e) => setError(e.message));
  }, [id]);

  async function pay() {
    setBusy(true);
    try {
      const x = await call<{ data: { url: string } }>(`/api/requests/my/${id}/pay`, { method: "POST" });
      window.location.assign(x.data.url);
    } catch (e) { toast.error((e as Error).message); setBusy(false); }
  }

  if (error) return <p className="text-destructive">{error}</p>;
  if (!r) return <LoadingScreen fullScreen={false} />;

  const info = [
    ["Address", `${r.pickupAddress}, ${r.areaName}`],
    ["Preferred", `${day(r.preferredDate)}, ${r.preferredTimeSlot}`],
    ["Scheduled", r.scheduledDate ? `${day(r.scheduledDate)}, ${r.scheduledTimeSlot}` : "Not scheduled yet"],
    ["Operator", r.operatorName ?? "Not assigned yet"],
    ["Instructions", r.instructions || "None"],
    ["Collection notes", r.collectionNotes || "None"],
    [r.finalFee ? "Final fee" : "Estimated fee", taka(r.finalFee ?? r.estimatedFee)],
  ];

  return (
    <div className="grid gap-4">
      <Link href="/dashboard/requests" className="text-sm font-semibold underline">Back to my requests</Link>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="mr-auto text-2xl font-bold">{r.requestNo}</h1>
        <StatusBadge status={r.status} />
        <PaymentBadge status={r.paymentStatus} />
        {r.status === "AWAITING_PAYMENT" && <Button disabled={busy} onClick={pay}>Pay now</Button>}
      </div>
      <dl className={`${card} grid gap-3 sm:grid-cols-2`}>
        {info.map(([k, v]) => (
          <div key={k}><dt className="text-xs text-muted-foreground">{k}</dt><dd className="text-sm font-semibold">{v}</dd></div>
        ))}
      </dl>
      <section className={card}>
        <h2 className="mb-3 font-bold">Items</h2>
        {r.items.map((i) => (
          <div key={i._id} className="flex gap-3 border-t border-border py-3 text-sm">
            {i.image && <Image src={i.image} alt={i.categoryName} width={64} height={64} className="size-16 rounded-xl object-cover" />}
            <div>
              <p className="font-semibold">{i.categoryName} ({taka(i.pricePerKg)}/kg)</p>
              <p>Estimated {i.estimatedWeight} kg{i.actualWeight != null && `, actual ${i.actualWeight} kg`}</p>
              {i.recyclableWeight != null && <p>Recyclable {i.recyclableWeight} kg, non-recyclable {i.nonRecyclableWeight} kg</p>}
              {i.description && <p className="text-muted-foreground">{i.description}</p>}
            </div>
          </div>
        ))}
        {!!r.collectionProofImages?.length && (
          <div className="flex flex-wrap gap-2 pt-3">
            {r.collectionProofImages.map((src) => <Image key={src} src={src} alt="Collection proof" width={96} height={96} className="size-24 rounded-xl object-cover" />)}
          </div>
        )}
      </section>
      <section className={card}>
        <h2 className="mb-3 font-bold">Timeline</h2>
        <StatusTimeline entries={timeline(r)} />
      </section>
    </div>
  );
}