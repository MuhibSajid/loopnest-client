"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PaymentBadge, StatusBadge } from "@/components/shared/status-badge";
import type { PaymentStatus, RequestStatus } from "@/lib/data";
import { call, card, field, taka } from "@/lib/customer";

type Item = { _id: string; categoryName: string; estimatedWeight: number; actualWeight?: number; recyclableWeight?: number; nonRecyclableWeight?: number; processingNotes?: string; image?: string };
type Pickup = {
  _id: string; requestNo: string; status: RequestStatus; paymentStatus: PaymentStatus;
  customerName: string; customerEmail: string; customerPhone?: string; pickupAddress: string; areaName: string;
  preferredDate: string; preferredTimeSlot: string; scheduledDate?: string; scheduledTimeSlot?: string;
  instructions?: string; rejectionReason?: string; operatorId?: string; operatorName?: string;
  estimatedFee: number; finalFee?: number; items: Item[];
};
type Operator = { _id?: string; id?: string; name: string };
type Area = { _id: string; name: string };

const STATUSES = ["REQUESTED", "APPROVED", "SCHEDULED", "COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED", "REJECTED", "CANCELLED"];
// সংগ্রহ শুরুর আগের অবস্থা
const BEFORE_COLLECTION = ["REQUESTED", "APPROVED", "SCHEDULED"];

export default function AdminRequests() {
  const [list, setList] = useState<Pickup[]>();
  const [operators, setOperators] = useState<Operator[]>([]);
  const [areas, setAreas] = useState<Area[]>([]);
  const [status, setStatus] = useState("");
  const [payment, setPayment] = useState("");
  const [area, setArea] = useState("");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const load = useCallback(() => {
    const q = new URLSearchParams({ page: String(page), sort });
    if (status) q.set("status", status);
    if (payment) q.set("paymentStatus", payment);
    if (area) q.set("areaId", area);
    if (search) q.set("search", search);
    call(`/api/admin/requests?${q}`).then((r) => { setList(r.data); setPages(r.meta.totalPages || 1); }).catch((e) => toast.error(e.message));
  }, [page, status, search, payment, area, sort]);
  useEffect(load, [load]);
  useEffect(() => { call("/api/admin/operators?status=active&limit=100").then((r) => setOperators(r.data)).catch((e) => toast.error(e.message)); }, []);
  useEffect(() => { call("/api/admin/areas?limit=100").then((r) => setAreas(r.data)).catch((e) => toast.error(e.message)); }, []);

  async function act(id: string, action: string, body: object = {}) {
    try { await call(`/api/admin/requests/${id}/${action}`, { method: "PATCH", body: JSON.stringify(body) }); toast.success("Updated"); load(); }
    catch (e) { toast.error((e as Error).message); }
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-2">
        <input aria-label="Search" placeholder="Search request no, customer" maxLength={50} className={`${field} flex-1`} value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select aria-label="Status" className={`${field} w-52!`} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.replaceAll("_", " ")}</option>)}
        </select>
        <select aria-label="Payment status" className={`${field} w-44!`} value={payment} onChange={(e) => { setPayment(e.target.value); setPage(1); }}>
          <option value="">All payments</option>
          {["UNPAID", "PENDING", "PAID", "FAILED"].map((s) => <option key={s}>{s}</option>)}
        </select>
        <select aria-label="Area" className={`${field} w-44!`} value={area} onChange={(e) => { setArea(e.target.value); setPage(1); }}>
          <option value="">All areas</option>
          {areas.map((a) => <option key={a._id} value={a._id}>{a.name}</option>)}
        </select>
        <select aria-label="Sort" className={`${field} w-44!`} value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="pickup">Pickup date</option>
        </select>
      </div>
      {!list ? <LoadingScreen fullScreen={false} /> : list.length === 0 ? <p>No requests found.</p> : list.map((r) => (
        <article key={r._id} className={`${card} grid gap-2`}>
          <div className="flex flex-wrap items-center gap-2"><b>{r.requestNo}</b><StatusBadge status={r.status} /><PaymentBadge status={r.paymentStatus} /></div>
          <p className="text-sm">{r.customerName} · {r.areaName} · {r.preferredDate.slice(0, 10)} · {taka(r.finalFee ?? r.estimatedFee)} · {r.operatorName ?? "No operator"}</p>
          <details className="text-sm">
            <summary className="cursor-pointer font-semibold">View details</summary>
            <div className="grid gap-1 pt-2">
              <p>Customer: {r.customerName}, {r.customerEmail} {r.customerPhone}</p>
              <p>Address: {r.pickupAddress}, {r.areaName}</p>
              <p>Preferred: {r.preferredDate.slice(0, 10)}, {r.preferredTimeSlot}</p>
              {r.scheduledDate && <p>Scheduled: {r.scheduledDate.slice(0, 10)}, {r.scheduledTimeSlot}</p>}
              {r.instructions && <p>Instructions: {r.instructions}</p>}
              {r.rejectionReason && <p>Rejection reason: {r.rejectionReason}</p>}
              {r.items.map((i) => (
                <p key={i._id}>
                  {i.categoryName}: estimated {i.estimatedWeight} kg
                  {i.actualWeight != null && `, actual ${i.actualWeight} kg`}
                  {i.recyclableWeight != null && `, recycled ${i.recyclableWeight} kg`}
                  {i.nonRecyclableWeight != null && `, non-recycled ${i.nonRecyclableWeight} kg`}
                  {i.processingNotes && ` (${i.processingNotes})`}
                  {i.image && <> (<a href={i.image} target="_blank" rel="noreferrer" className="underline">photo</a>)</>}
                </p>
              ))}
            </div>
          </details>
          {BEFORE_COLLECTION.includes(r.status) && (
            <div className="flex flex-wrap gap-2">
              <select aria-label="Assign operator" className={`${field} w-56!`} value={r.operatorId ?? ""} onChange={(e) => e.target.value && act(r._id, "assign", { operatorId: e.target.value })}>
                <option value="">{r.status === "REQUESTED" ? "Approve and assign" : "Assign operator"}</option>
                {operators.map((o) => <option key={o._id ?? o.id} value={o._id ?? o.id}>{o.name}</option>)}
              </select>
              <Button variant="outline" onClick={() => { const reason = window.prompt("Reason for rejection"); if (reason) act(r._id, "reject", { reason }); }}>Reject</Button>
              <Button variant="outline" onClick={() => { if (window.confirm(`Cancel ${r.requestNo}?`)) act(r._id, "cancel"); }}>Cancel</Button>
            </div>
          )}
        </article>
      ))}
      <div className="flex items-center justify-center gap-3 text-sm">
        <Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
        {page} / {pages}
        <Button variant="outline" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</Button>
      </div>
    </div>
  );
}