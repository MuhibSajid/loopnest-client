"use client";
import { useEffect, useState } from "react";
import { call, card, taka } from "@/lib/customer";

type Stats = { total: number; byStatus: { _id: string; count: number }[]; weights: { collected: number }; monthly: { amount: number }[] };

export default function Overview() {
  const [stats, setStats] = useState<Stats>();
  const [error, setError] = useState("");
  useEffect(() => {
    call<{ data: Stats }>("/api/stats").then((r) => setStats(r.data)).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-destructive">{error}</p>;
  if (!stats) return <p>Loading…</p>;
  const count = (s: string) => stats.byStatus.find((x) => x._id === s)?.count ?? 0;
  const tiles = [
    ["Total requests", stats.total],
    ["Awaiting payment", count("AWAITING_PAYMENT")],
    ["Collected weight", `${stats.weights.collected} kg`],
    ["Total paid", taka(stats.monthly.reduce((n, m) => n + m.amount, 0))],
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {tiles.map(([label, value]) => (
        <div key={label} className={card}>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-bold">{value}</p>
        </div>
      ))}
    </div>
  );
}
