"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useEffect, useState } from "react";
import Link from "next/link";
import { StatusBadge } from "@/components/shared/status-badge";
import { call, card, taka, type Pickup } from "@/lib/customer";
import type { RequestStatus } from "@/lib/data";

type Stats = { total: number; byStatus: { _id: RequestStatus; count: number }[]; weights: { collected: number }; monthly: { amount: number }[] };

export default function Overview() {
  const [data, setData] = useState<{ stats: Stats; recent: Pickup[] }>();
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([call<{ data: Stats }>("/api/stats"), call<{ data: Pickup[] }>("/api/requests/my")])
      .then(([s, r]) => setData({ stats: s.data, recent: r.data.slice(0, 5) }))
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-destructive">{error}</p>;
  if (!data) return <LoadingScreen fullScreen={false} />;
  const { stats, recent } = data;
  const count = (...s: string[]) => stats.byStatus.filter((x) => s.includes(x._id)).reduce((n, x) => n + x.count, 0);
  const tiles = [
    ["Total requests", stats.total],
    ["Pending", count("REQUESTED", "APPROVED")],
    ["Scheduled", count("SCHEDULED")],
    ["Completed", count("COMPLETED")],
    ["Awaiting payment", count("AWAITING_PAYMENT")],
    ["Collected weight", `${stats.weights.collected} kg`],
    ["Total paid", taka(stats.monthly.reduce((n, m) => n + m.amount, 0))],
  ];

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map(([label, value]) => (
          <div key={label} className={card}>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <section className={card}>
        <h2 className="mb-3 font-bold">Recent requests</h2>
        {recent.length === 0 && <Link href="/dashboard/request-pickup" className="underline">Request your first pickup</Link>}
        {recent.map((r) => (
          <Link key={r._id} href={`/dashboard/requests/${r._id}`} className="flex items-center justify-between gap-3 border-t border-border py-3 text-sm">
            <span className="font-semibold">{r.requestNo}</span>
            <StatusBadge status={r.status as RequestStatus} />
          </Link>
        ))}
      </section>
      <section className={card}>
        <h2 className="mb-3 font-bold">Status overview</h2>
        {stats.byStatus.map((s) => (
          <div key={s._id} className="flex items-center gap-3 py-1.5">
            <span className="w-40"><StatusBadge status={s._id} /></span>
            <progress className="h-2 flex-1 accent-forest" value={s.count} max={stats.total} aria-label={s._id} />
            <span className="w-8 text-right text-sm">{s.count}</span>
          </div>
        ))}
      </section>
    </div>
  );
}