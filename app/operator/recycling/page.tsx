"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { call, card } from "@/lib/customer";
import { JobCard, type Center, type Job } from "../dashboard/job-card";

export default function Recycling() {
  const [waiting, setWaiting] = useState<Job[]>();
  const [done, setDone] = useState<Job[]>([]);
  const [centers, setCenters] = useState<Center[]>([]);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    Promise.all([
      call("/api/operator/requests?status=PAID&limit=100"),
      call("/api/operator/requests?status=COMPLETED&limit=20"),
      call("/api/operator/recycling-centers"),
    ])
      .then(([p, c, rc]) => { setWaiting(p.data); setDone(c.data); setCenters(rc.data); })
      .catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  if (error) return <p className="text-destructive">{error}</p>;
  if (!waiting) return <LoadingScreen fullScreen={false} />;
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-bold">Sorting and recycling</h1>
      {waiting.length === 0 && <p className="text-muted-foreground">No paid requests are waiting for processing.</p>}
      {waiting.map((job) => <JobCard key={job._id} job={job} centers={centers} reload={load} />)}
      <section className={card}>
        <h2 className="mb-2 font-bold">Recently completed</h2>
        {done.length === 0 && <p className="text-sm text-muted-foreground">Nothing completed yet.</p>}
        {done.map((j) => <Link key={j._id} href={`/operator/requests/${j._id}`} className="block border-t border-border py-2 text-sm underline">{j.requestNo}, {j.customerName}</Link>)}
      </section>
    </div>
  );
}