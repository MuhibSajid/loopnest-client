"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { call, card, field, taka, type Pickup } from "@/lib/customer";

const STATUSES = ["REQUESTED", "APPROVED", "SCHEDULED", "COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED", "REJECTED", "CANCELLED"];

export default function MyRequests() {
  const [list, setList] = useState<Pickup[]>();
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const load = useCallback(() => {
    const q = new URLSearchParams({ page: String(page), sort });
    if (status) q.set("status", status);
    if (search) q.set("search", search);
    call(`/api/requests/my?${q}`)
      .then((r) => { setList(r.data); setPages(r.meta.totalPages || 1); })
      .catch((e) => toast.error(e.message));
  }, [page, status, search, sort]);
  useEffect(load, [load]);

  async function cancel(id: string) {
    if (!window.confirm("Cancel this request?")) return;
    try { await call(`/api/requests/my/${id}/cancel`, { method: "PATCH" }); toast.success("Request cancelled"); load(); }
    catch (e) { toast.error((e as Error).message); }
  }
  async function pay(id: string) {
    try { const r = await call(`/api/requests/my/${id}/pay`, { method: "POST" }); window.location.assign(r.data.url); }
    catch (e) { toast.error((e as Error).message); }
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-2">
        <input aria-label="Search" placeholder="Search request no, category, area" className={`${field} flex-1`} value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select aria-label="Status" className={`${field} w-52!`} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.replaceAll("_", " ")}</option>)}
        </select>
        <select aria-label="Sort by date" className={`${field} w-40!`} value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
      {!list ? <LoadingScreen fullScreen={false} /> : list.length === 0 ? <p>No requests found.</p> : list.map((r) => (
        <article key={r._id} className={`${card} flex flex-wrap items-center justify-between gap-3`}>
          <div>
            <p className="font-bold">{r.requestNo} <span className="ml-2 rounded-full bg-accent px-3 py-1 text-xs">{r.status.replaceAll("_", " ")}</span></p>
            <p className="text-sm text-muted-foreground">{r.items.map((i) => `${i.categoryName} ${i.actualWeight ?? i.estimatedWeight} kg`).join(", ")} · {r.areaName} · {r.preferredDate.slice(0, 10)}</p>
            <p className="text-sm font-semibold">{r.finalFee ? `Final fee ${taka(r.finalFee)}` : `Estimated ${taka(r.estimatedFee)}`} · {r.paymentStatus}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" nativeButton={false} render={<Link href={`/dashboard/requests/${r._id}`} />}>View details</Button>
            {["REQUESTED", "APPROVED", "SCHEDULED"].includes(r.status) && <Button variant="outline" onClick={() => cancel(r._id)}>Cancel</Button>}
            {r.status === "AWAITING_PAYMENT" && <Button onClick={() => pay(r._id)}>Pay now</Button>}
          </div>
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