"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useEffect, useState } from "react";
import Link from "next/link";
import { call, card, taka } from "@/lib/customer";

type Payment = { _id: string; requestId: string; requestNo: string; transactionId: string; amount: number; status: string; method?: string; createdAt: string; paidAt?: string };

export default function Payments() {
  const [list, setList] = useState<Payment[]>();
  const [error, setError] = useState("");
  useEffect(() => {
    call<{ data: Payment[] }>("/api/payments/my").then((r) => setList(r.data)).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-destructive">{error}</p>;
  if (!list) return <LoadingScreen fullScreen={false} />;
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-bold">Payments</h1>
      {list.length === 0 && <p className="text-muted-foreground">No payments yet.</p>}
      {list.map((p) => (
        <article key={p._id} className={`${card} flex flex-wrap items-center justify-between gap-3`}>
          <div className="min-w-0 text-sm">
            <p className="font-bold">{p.requestNo}: {taka(p.amount)}</p>
            <p className="break-all text-muted-foreground">{p.transactionId}</p>
            <p>{p.status}{p.method && `, ${p.method}`}, {new Date(p.paidAt ?? p.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</p>
          </div>
          <Link href={`/dashboard/requests/${p.requestId}`} className="text-sm font-semibold underline">View details</Link>
        </article>
      ))}
    </div>
  );
}
