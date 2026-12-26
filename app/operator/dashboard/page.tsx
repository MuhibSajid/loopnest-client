"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useEffect, useState } from "react";
import { call, card } from "@/lib/customer";

type Stats = {
  total: number;
  byStatus: { _id: string; count: number }[];
  byCategory: { _id: string; weight: number }[];
  weights: { collected: number; recyclable: number; nonRecyclable: number };
};

function Bars({ title, rows, unit = "" }: { title: string; rows: [string, number][]; unit?: string }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <section className={card}>
      <h2 className="mb-3 font-bold">{title}</h2>
      {rows.length === 0 && <p className="text-sm text-muted-foreground">No data yet.</p>}
      {rows.map(([label, value]) => (
        <div key={label} className="py-1.5 text-sm">
          <div className="flex justify-between gap-2"><span>{label}</span><span className="font-semibold">{Math.round(value * 100) / 100}{unit}</span></div>
          <progress className="h-2 w-full accent-forest" value={value} max={max} aria-label={label} />
        </div>
      ))}
    </section>
  );
}

export default function OperatorOverview() {
  const [stats, setStats] = useState<Stats>();
  const [error, setError] = useState("");
  useEffect(() => {
    call<{ data: Stats }>("/api/stats").then((r) => setStats(r.data)).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-destructive">{error}</p>;
  if (!stats) return <LoadingScreen fullScreen={false} />;
  const count = (...s: string[]) => stats.byStatus.filter((x) => s.includes(x._id)).reduce((n, x) => n + x.count, 0);
  const tiles = [
    ["Total assigned", stats.total],
    ["New assigned", count("APPROVED")],
    ["Scheduled pickups", count("SCHEDULED")],
    ["Collected", count("COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED")],
    ["Completed", count("COMPLETED")],
  ];
  const { collected, recyclable, nonRecyclable } = stats.weights;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {tiles.map(([label, value]) => (
          <div key={label} className={card}>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Bars title="Collection statistics" rows={stats.byStatus.map((s) => [s._id.replaceAll("_", " "), s.count])} />
        <Bars title="Waste categories" unit=" kg" rows={stats.byCategory.map((c) => [c._id, c.weight])} />
        <Bars title="Total collected weight" unit=" kg" rows={[["Collected", collected], ["Recyclable", recyclable], ["Non-recyclable", nonRecyclable]]} />
      </div>
    </div>
  );
}