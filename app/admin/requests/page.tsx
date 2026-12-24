"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { call, card, field, taka } from "@/lib/customer";

const STATUSES = ["REQUESTED", "APPROVED", "SCHEDULED", "AWAITING_PAYMENT", "PAID", "COMPLETED", "REJECTED", "CANCELLED"];

export default function AdminRequests() {
  const [list, setList] = useState<any[]>();
  const [operators, setOperators] = useState<any[]>([]);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const load = useCallback(() => {
    const q = new URLSearchParams({ page: String(page) });
    if (status) q.set("status", status);
    if (search) q.set("search", search);
    call(`/api/admin/requests?${q}`).then((r) => { setList(r.data); setPages(r.meta.totalPages || 1); }).catch((e) => toast.error(e.message));
  }, [page, status, search]);
  useEffect(load, [load]);
  useEffect(() => { call("/api/admin/operators?status=active&limit=100").then((r) => setOperators(r.data)).catch((e) => toast.error(e.message)); }, []);

  async function act(id: string, action: string, body: object = {}) {
    try { await call(`/api/admin/requests/${id}/${action}`, { method: "PATCH", body: JSON.stringify(body) }); toast.success("Updated"); load(); }
    catch (e) { toast.error((e as Error).message); }
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-2">
        <input aria-label="Search" placeholder="Search request no, customer" className={`${field} flex-1`} value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select aria-label="Status" className={`${field} !w-52`} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.replaceAll("_", " ")}</option>)}
        </select>
      </div>
      {!list ? <p>Loading…</p> : list.length === 0 ? <p>No requests found.</p> : list.map((r) => (
        <article key={r._id} className={`${card} grid gap-2`}>
          <p className="font-bold">{r.requestNo} <span className="ml-2 rounded-full bg-accent px-3 py-1 text-xs">{r.status.replaceAll("_", " ")}</span></p>
          <p className="text-sm">{r.customerName} · {r.areaName} · {r.preferredDate.slice(0, 10)} · {taka(r.finalFee ?? r.estimatedFee)} · {r.operatorName ?? "No operator"}</p>
          <div className="flex flex-wrap gap-2">
            {r.status === "REQUESTED" && <Button onClick={() => act(r._id, "approve")}>Approve</Button>}
            {["REQUESTED", "APPROVED"].includes(r.status) && (
              <Button variant="outline" onClick={() => { const reason = window.prompt("Reason for rejection"); if (reason) act(r._id, "reject", { reason }); }}>Reject</Button>
            )}
            {["APPROVED", "SCHEDULED"].includes(r.status) && (
              <select aria-label="Assign operator" className={`${field} !w-56`} value={r.operatorId ?? ""} onChange={(e) => e.target.value && act(r._id, "assign", { operatorId: e.target.value })}>
                <option value="">Assign operator</option>
                {operators.map((o) => <option key={o._id ?? o.id} value={o._id ?? o.id}>{o.name}</option>)}
              </select>
            )}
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
