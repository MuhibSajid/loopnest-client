"use client";
import { LoadingScreen } from "@/components/shared/loading-screen";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { call, card, field } from "@/lib/customer";

type Operator = { _id: string; name: string; email: string; phone?: string; isActive: boolean; assignedRequests: number };

export default function Operators() {
  const [list, setList] = useState<Operator[]>();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    const q = new URLSearchParams({ page: String(page), limit: "10" });
    if (search) q.set("search", search);
    if (status) q.set("status", status);
    call<{ data: Operator[]; meta: { totalPages: number } }>(`/api/admin/operators?${q}`)
      .then((r) => { setList(r.data); setPages(r.meta.totalPages || 1); })
      .catch((e) => toast.error(e.message));
  }, [page, search, status]);
  useEffect(load, [load]);

  // অ্যাকাউন্ট তৈরি হয় Next.js রুটে (Better Auth পাসওয়ার্ড hash করে)
  async function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/operators", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.details?.[0]?.message ?? data?.message ?? "Request failed");
      toast.success("Operator created");
      form.reset();
      load();
    } catch (err) { toast.error((err as Error).message); }
    setBusy(false);
  }

  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-bold">Operators</h1>
      <form onSubmit={create} className={`${card} grid gap-2 sm:grid-cols-2`}>
        <input name="name" required minLength={2} aria-label="Full name" placeholder="Full name" className={field} />
        <input name="email" type="email" required aria-label="Email" placeholder="Email" className={field} />
        <input name="phone" type="tel" required minLength={6} aria-label="Phone number" placeholder="Phone number" className={field} />
        <input name="password" type="password" required minLength={8} autoComplete="new-password" aria-label="Temporary password" placeholder="Temporary password" className={field} />
        <Button type="submit" disabled={busy} className="sm:col-span-2">Add operator</Button>
      </form>
      <div className="flex flex-wrap gap-2">
        <input aria-label="Search" placeholder="Search name, email, phone" maxLength={50} className={`${field} flex-1`} value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select aria-label="Status" className={`${field} w-44!`} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      {!list ? <LoadingScreen fullScreen={false} /> : list.length === 0 ? <p>No operators found.</p> : list.map((o) => (
        <Link key={o._id} href={`/admin/operators/${o._id}`} className={`${card} flex flex-wrap items-center justify-between gap-2 text-sm`}>
          <div className="min-w-0">
            <p className="font-bold">{o.name}</p>
            <p className="break-all">{o.email} {o.phone}</p>
          </div>
          <p>{o.assignedRequests} assigned, {o.isActive ? "Active" : "Inactive"}</p>
        </Link>
      ))}
      <div className="flex items-center justify-center gap-3 text-sm">
        <Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
        {page} / {pages}
        <Button variant="outline" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</Button>
      </div>
    </div>
  );
}