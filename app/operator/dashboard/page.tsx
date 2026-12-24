"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { call, field } from "@/lib/customer";
import { JobCard, type Center, type Job } from "./job-card";

const STATUSES = ["APPROVED", "SCHEDULED", "AWAITING_PAYMENT", "PAID", "COMPLETED"];

export default function OperatorDashboard() {
  const [jobs, setJobs] = useState<Job[]>();
  const [centers, setCenters] = useState<Center[]>([]);
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const load = useCallback(() => {
    const q = new URLSearchParams({ page: String(page) });
    if (status) q.set("status", status);
    call(`/api/operator/requests?${q}`)
      .then((r) => { setJobs(r.data); setPages(r.meta.totalPages || 1); })
      .catch((e) => toast.error(e.message));
  }, [page, status]);
  useEffect(load, [load]);
  useEffect(() => {
    call("/api/operator/recycling-centers").then((r) => setCenters(r.data)).catch(() => {});
  }, []);

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">My pickups</h1>
        <select aria-label="Status" className={`${field} !w-52`} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.replaceAll("_", " ")}</option>)}
        </select>
      </div>
      {!jobs ? <p>Loading…</p> : jobs.length === 0 ? <p>No assigned pickups.</p> : jobs.map((job) => (
        <JobCard key={`${job._id}-${job.status}`} job={job} centers={centers} reload={load} />
      ))}
      <div className="flex items-center justify-center gap-3 text-sm">
        <Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
        {page} / {pages}
        <Button variant="outline" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</Button>
      </div>
    </div>
  );
}
