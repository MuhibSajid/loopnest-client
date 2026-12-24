"use client";
import { useEffect, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { call, card, taka } from "@/lib/customer";

type Row = { _id: string; count?: number; weight?: number; amount?: number };
type Stats = { total: number; byStatus: Row[]; byCategory: Row[]; byArea: Row[]; monthly: Row[]; weights: { collected: number; recyclable: number; nonRecyclable: number } };

export default function AdminOverview() {
  const [s, setS] = useState<Stats>();
  const [error, setError] = useState("");
  useEffect(() => { call("/api/stats").then((r) => setS(r.data)).catch((e) => setError(e.message)); }, []);
  if (error) return <p className="text-destructive">{error}</p>;
  if (!s) return <p>Loading…</p>;

  const charts: [string, Row[], keyof Row][] = [
    ["Monthly revenue (৳)", s.monthly, "amount"],
    ["Collected weight by category (kg)", s.byCategory, "weight"],
    ["Requests by area", s.byArea, "count"],
    ["Requests by status", s.byStatus, "count"],
  ];
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className={card}>Total requests<p className="text-2xl font-bold">{s.total}</p></div>
      <div className={card}>Revenue<p className="text-2xl font-bold">{taka(s.monthly.reduce((n, m) => n + (m.amount ?? 0), 0))}</p></div>
      <div className={`${card} md:col-span-2`}>Collected {s.weights.collected} kg · Recyclable {s.weights.recyclable} kg · Non-recyclable {s.weights.nonRecyclable} kg</div>
      {charts.map(([title, data, key]) => (
        <div key={title} className={card}>
          <h2 className="mb-3 font-semibold">{title}</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data}>
              <XAxis dataKey="_id" fontSize={11} /><YAxis fontSize={11} /><Tooltip />
              <Bar dataKey={key} fill="var(--primary)" radius={6} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ))}
    </div>
  );
}
