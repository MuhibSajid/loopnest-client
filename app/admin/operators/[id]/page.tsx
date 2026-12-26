"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/status-badge";
import { call, card, field } from "@/lib/customer";
import type { RequestStatus } from "@/lib/data";

type Operator = { name: string; email: string; phone?: string; isActive: boolean; assignedRequests: number; stats: Partial<Record<RequestStatus, number>> };
type Job = { _id: string; requestNo: string; customerName: string; areaName: string; status: RequestStatus };

export default function OperatorDetails() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [op, setOp] = useState<Operator>();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    call<{ data: Operator }>(`/api/admin/operators/${id}`).then((r) => setOp(r.data)).catch((e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);
  useEffect(() => {
    call<{ data: Job[]; meta: { totalPages: number } }>(`/api/admin/requests?operatorId=${id}&page=${page}`)
      .then((r) => { setJobs(r.data); setPages(r.meta.totalPages || 1); })
      .catch((e) => toast.error(e.message));
  }, [id, page]);

  async function patch(body: object) {
    try {
      await call(`/api/admin/operators/${id}`, { method: "PATCH", body: JSON.stringify(body) });
      toast.success("Saved");
      load();
    } catch (e) { toast.error((e as Error).message); }
  }

  async function remove() {
    if (!window.confirm(`Delete ${op?.name}? Operators with collection records are deactivated instead.`)) return;
    try {
      const r = await call<{ message: string }>(`/api/admin/operators/${id}`, { method: "DELETE" });
      toast.success(r.message);
      router.push("/admin/operators");
    } catch (e) { toast.error((e as Error).message); }
  }

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    patch(Object.fromEntries(new FormData(e.currentTarget)));
  }

  if (error) return <p className="text-destructive">{error}</p>;
  if (!op) return <LoadingScreen fullScreen={false} />;
  return (
    <div className="grid gap-4">
      <Link href="/admin/operators" className="text-sm font-semibold underline">Back to operators</Link>
      <div>
        <h1 className="text-2xl font-bold">{op.name}</h1>
        <p className="text-sm break-all">{op.email}, {op.isActive ? "Active" : "Inactive"}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          ["Assigned", op.assignedRequests],
          ["Scheduled", op.stats.SCHEDULED ?? 0],
          ["Awaiting payment", op.stats.AWAITING_PAYMENT ?? 0],
          ["Completed", op.stats.COMPLETED ?? 0],
        ].map(([label, value]) => (
          <div key={label} className={card}><p className="text-sm text-muted-foreground">{label}</p><p className="text-2xl font-bold">{value}</p></div>
        ))}
      </div>
      <form onSubmit={save} className={`${card} grid gap-2 sm:grid-cols-2`}>
        <input name="name" required minLength={2} defaultValue={op.name} aria-label="Full name" className={field} />
        <input name="phone" type="tel" required minLength={6} defaultValue={op.phone} aria-label="Phone number" className={field} />
        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <Button type="submit">Update</Button>
          <Button type="button" variant="outline" onClick={() => patch({ isActive: !op.isActive })}>{op.isActive ? "Deactivate" : "Activate"}</Button>
          <Button type="button" variant="destructive" onClick={remove}>Delete</Button>
        </div>
      </form>
      <section className={card}>
        <h2 className="mb-2 font-bold">Assigned requests</h2>
        {jobs.length === 0 && <p className="text-sm text-muted-foreground">No requests assigned yet.</p>}
        {jobs.map((j) => (
          <div key={j._id} className="flex flex-wrap items-center justify-between gap-2 border-t border-border py-2 text-sm">
            <span><b>{j.requestNo}</b> {j.customerName}, {j.areaName}</span>
            <StatusBadge status={j.status} />
          </div>
        ))}
        <div className="flex items-center justify-center gap-3 pt-3 text-sm">
          <Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
          {page} / {pages}
          <Button variant="outline" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</Button>
        </div>
      </section>
    </div>
  );
}