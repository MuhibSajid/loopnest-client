"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { call, card } from "@/lib/customer";
import { JobCard, type Center, type Job } from "../../dashboard/job-card";

type Detail = Omit<Job, "items"> & {
  customerEmail: string; collectionNotes?: string; collectionProofImages?: string[];
  items: (Job["items"][number] & { description?: string; image?: string })[];
};

export default function OperatorRequest() {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<Detail>();
  const [centers, setCenters] = useState<Center[]>([]);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    call<{ data: Detail }>(`/api/operator/requests/${id}`).then((r) => setJob(r.data)).catch((e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);
  useEffect(() => {
    call("/api/operator/recycling-centers").then((r) => setCenters(r.data)).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-destructive">{error}</p>;
  if (!job) return <LoadingScreen fullScreen={false} />;
  return (
    <div className="grid gap-4">
      <Link href="/operator/requests" className="text-sm font-semibold underline">Back to assigned requests</Link>
      <JobCard key={job.status} job={job} centers={centers} reload={load} />
      <section className={`${card} grid gap-3 text-sm`}>
        <h2 className="font-bold">Details</h2>
        <p>Customer email: {job.customerEmail}</p>
        {job.items.map((i) => (
          <div key={i._id} className="flex gap-3">
            {i.image && <Image src={i.image} alt={i.categoryName} width={80} height={80} className="size-20 rounded-xl object-cover" />}
            <p><b>{i.categoryName}</b>: estimated {i.estimatedWeight} kg{i.actualWeight != null && `, actual ${i.actualWeight} kg`}{i.description && `. ${i.description}`}</p>
          </div>
        ))}
        {job.collectionNotes && <p>Collection notes: {job.collectionNotes}</p>}
        <div className="flex flex-wrap gap-2">
          {job.collectionProofImages?.map((src) => (
            <Image key={src} src={src} alt="Collection proof" width={96} height={96} className="size-24 rounded-xl object-cover" />
          ))}
        </div>
      </section>
    </div>
  );
}