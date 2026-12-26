"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useEffect, useState } from "react";
import Link from "next/link";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { call, card, field } from "@/lib/customer";
import type { RequestStatus } from "@/lib/data";
import type { Job } from "../dashboard/job-card";

const STATUSES = ["APPROVED", "SCHEDULED", "COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED"];

export default function AssignedRequests() {
  const [list, setList] = useState<Job[]>();
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    let stale = false;
    const q = new URLSearchParams({ page: String(page), sort });
    if (status) q.set("status", status);
    if (search) q.set("search", search);
    call(`/api/operator/requests?${q}`)
      .then((r) => { if (!stale) { setList(r.data); setPages(r.meta.totalPages || 1); setError(""); } })
      .catch((e) => { if (!stale) setError(e.message); });
    return () => { stale = true; };
  }, [page, status, search, sort]);

  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-bold">Assigned requests</h1>
      <div className="flex flex-wrap gap-2">
        <input aria-label="Search" placeholder="Search request no, customer" maxLength={50} className={`${field} flex-1`} value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select aria-label="Status" className={`${field} w-52!`} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.replaceAll("_", " ")}</option>)}
        </select>
        <select aria-label="Sort" className={`${field} w-44!`} value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="pickup">Pickup date</option>
        </select>
      </div>
      {error && <p className="text-destructive">{error}</p>}
      {!list ? !error && <LoadingScreen fullScreen={false} /> : list.length === 0 ? <p>No requests found.</p> : list.map((r) => (
        <Link key={r._id} href={`/operator/requests/${r._id}`} className={`${card} flex flex-wrap items-center justify-between gap-3`}>
          <div className="min-w-0 text-sm">
            <p className="font-bold">{r.requestNo}</p>
            <p>{r.customerName} · {r.pickupAddress}, {r.areaName}</p>
            <p>Preferred {r.preferredDate.slice(0, 10)}{r.scheduledDate && ` · Scheduled ${r.scheduledDate.slice(0, 10)}`}</p>
            <p className="text-muted-foreground">{r.items.map((i) => `${i.categoryName} (est. ${i.estimatedWeight} kg)`).join(", ")}</p>
          </div>
          <StatusBadge status={r.status as RequestStatus} />
        </Link>
      ))}
      <div className="flex items-center justify-center gap-3 text-sm">
        <Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
        {page} / {pages}
        <Button variant="outline" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</Button>
      </div>
    </div>
  );
}