"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useEffect, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { call, card, taka } from "@/lib/customer";

type Row = { _id: string; count?: number; weight?: number; amount?: number };
type Stats = {
  total: number; totalCustomers: number; totalOperators: number;
  byStatus: Row[]; byCategory: Row[]; byArea: Row[]; byCenter: Row[]; monthly: Row[]; monthlyRequests: Row[];
  weights: { collected: number; recyclable: number; nonRecyclable: number };
};

export default function AdminOverview() {
  const [s, setS] = useState<Stats>();
  const [error, setError] = useState("");
  useEffect(() => { call("/api/stats").then((r) => setS(r.data)).catch((e) => setError(e.message)); }, []);
  if (error) return <p className="text-destructive">{error}</p>;
  if (!s) return <LoadingScreen fullScreen={false} />;

  const count = (...list: string[]) => s.byStatus.filter((x) => list.includes(x._id)).reduce((n, x) => n + (x.count ?? 0), 0);
  const { collected, recyclable, nonRecyclable } = s.weights;
  const tiles = [
    ["Total customers", s.totalCustomers],
    ["Total operators", s.totalOperators],
    ["Total requests", s.total],
    ["Pending requests", count("REQUESTED", "APPROVED")],
    ["Scheduled pickups", count("SCHEDULED")],
    ["Completed requests", count("COMPLETED")],
    ["Waste collected", `${collected.toFixed(1)} kg`],
    ["Recycled waste", `${recyclable.toFixed(1)} kg`],
    ["Total revenue", taka(s.monthly.reduce((n, m) => n + (m.amount ?? 0), 0))],
  ];
  const charts: [string, Row[], keyof Row][] = [
    ["Monthly collection requests", s.monthlyRequests ?? [], "count"],
    ["Monthly revenue (৳)", s.monthly, "amount"],
    ["Waste categories (kg)", s.byCategory, "weight"],
    ["Recycled vs non-recycled (kg)", [{ _id: "Recycled", weight: recyclable }, { _id: "Non-recycled", weight: nonRecyclable }], "weight"],
    ["Requests by area", s.byArea, "count"],
    ["Recycled by center (kg)", s.byCenter ?? [], "weight"],
    ["Request status", s.byStatus.map((x) => ({ ...x, _id: x._id.replaceAll("_", " ") })), "count"],
  ];

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {tiles.map(([label, value]) => (
          <div key={label} className={card}>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {charts.map(([title, data, key]) => (
          <div key={title} className={`${card} min-w-0`}>
            <h2 className="mb-3 font-semibold">{title}</h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data}>
                <XAxis dataKey="_id" fontSize={11} /><YAxis fontSize={11} width={40} /><Tooltip />
                <Bar dataKey={key} fill="var(--primary)" radius={6} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ))}
      </div>
    </div>
  );
}