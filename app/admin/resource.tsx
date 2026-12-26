"use client";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { call, card, field } from "@/lib/customer";
import { uploadImage } from "@/lib/upload";

export type Field = { name: string; label: string; type?: "number" | "url" | "email" | "password" | "tel" | "list" | "image"; optional?: boolean; createOnly?: boolean };

type Row = {
  _id?: string; id?: string; name: string; email?: string; city?: string; location?: string; pricePerKg?: number;
  description?: string; image?: string; examples?: string[]; isActive?: boolean; [key: string]: unknown;
};

const PAGE_SIZE = 10;

export function Resource({ title, path, createPath, fields, canDelete = true }: { title: string; path: string; createPath?: string; fields: Field[]; canDelete?: boolean }) {
  const [list, setList] = useState<Row[]>([]);
  const [editing, setEditing] = useState<Row | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const idOf = (x: Row) => x._id ?? x.id;

  const load = useCallback(() => {
    call(`${path}?limit=100`).then((r) => setList(r.data)).catch((e) => toast.error(e.message));
  }, [path]);
  useEffect(load, [load]);

  const term = search.trim().toLowerCase();
  const filtered = list.filter(
    (x) =>
      (!status || (x.isActive === false ? "inactive" : "active") === status) &&
      (!term || [x.name, x.email, x.city, x.location, x.description].some((v) => v?.toLowerCase().includes(term)))
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  // মুছে ফেলা বা ফিল্টারের পর পেজ সংখ্যা কমলে শেষ পেজে থাকে
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  async function run(fn: () => Promise<unknown>) {
    try { await fn(); toast.success("Saved"); load(); return true; }
    catch (e) { toast.error((e as Error).message); return false; }
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const body: Record<string, unknown> = {};
    for (const f of fields) {
      if (editing && f.createOnly) continue;
      const v = String(form.get(f.name) ?? "").trim();
      if (f.type === "image") {
        const file = form.get(f.name) as File;
        if (file.size) {
          try { body[f.name] = await uploadImage(file); }
          catch (err) { return void toast.error((err as Error).message); }
        }
        continue;
      }
      body[f.name] = f.type === "number" ? Number(v) : f.type === "list" ? v.split(",").map((s) => s.trim()).filter(Boolean) : v;
    }
    const ok = await run(async () => {
      if (!editing && createPath) {
        // এই রুটটি Next.js-এই আছে (একই origin)
        const res = await fetch(createPath, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        const data = await res.json().catch(() => null);
        if (!res.ok) throw new Error(data?.details?.[0]?.message ?? data?.message ?? "Request failed");
      } else {
        await call(editing ? `${path}/${idOf(editing)}` : path, { method: editing ? "PATCH" : "POST", body: JSON.stringify(body) });
      }
    });
    if (ok) { setEditing(null); formEl.reset(); }
  }

  return (
    <section className="mb-10 grid gap-3">
      <h2 className="text-xl font-bold">{title}</h2>
      <form key={editing ? idOf(editing) : "new"} onSubmit={submit} className={`${card} grid gap-2 sm:grid-cols-2`}>
        {fields.filter((f) => !(editing && f.createOnly)).map((f) => f.type === "image" ? (
          <label key={f.name} className="text-sm">{f.label}{editing && " (leave empty to keep current)"}
            <input name={f.name} type="file" required={!editing} accept="image/jpeg,image/png,image/webp" className="mt-1 block max-w-full" />
          </label>
        ) : (
          <input key={f.name} name={f.name} aria-label={f.label} placeholder={f.label} required={!f.optional} className={field}
            type={!f.type || f.type === "list" ? "text" : f.type} step={f.type === "number" ? "0.01" : undefined}
            defaultValue={[editing?.[f.name] ?? ""].flat().join(", ")} />
        ))}
        <div className="flex gap-2">
          <Button type="submit">{editing ? "Update" : "Add"}</Button>
          {editing && <Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel</Button>}
        </div>
      </form>
      <div className="flex flex-wrap gap-2">
        <input aria-label={`Search ${title}`} placeholder="Search" className={`${field} flex-1`} value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select aria-label="Status" className={`${field} w-44!`} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      {filtered.length === 0 && <p className="text-sm text-muted-foreground">Nothing found.</p>}
      {visible.map((x) => (
        <div key={idOf(x)} className={`${card} flex flex-wrap items-center justify-between gap-2`}>
          <p className="text-sm"><b>{x.name}</b> · {x.email ?? x.city ?? x.location ?? `৳${x.pricePerKg}/kg`} · {x.isActive === false ? "Inactive" : "Active"}</p>
          {(x.description || x.image) && (
            <details className="order-last w-full text-sm">
              <summary className="cursor-pointer font-semibold">View details</summary>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {x.image && <img src={x.image} alt={x.name} className="my-2 size-28 rounded-xl object-cover" />}
              <p>{x.description}</p>
              {!!x.examples?.length && <p>Examples: {x.examples.join(", ")}</p>}
            </details>
          )}
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setEditing(x)}>Edit</Button>
            <Button variant="outline" onClick={() => run(() => call(`${path}/${idOf(x)}`, { method: "PATCH", body: JSON.stringify({ isActive: x.isActive === false }) }))}>
              {x.isActive === false ? "Activate" : "Deactivate"}
            </Button>
            {canDelete && <Button variant="destructive" onClick={() => window.confirm(`Delete ${x.name}?`) && run(() => call(`${path}/${idOf(x)}`, { method: "DELETE" }))}>Delete</Button>}
          </div>
        </div>
      ))}
      <div className="flex items-center justify-center gap-3 text-sm">
        <Button variant="outline" disabled={current <= 1} onClick={() => setPage(current - 1)}>Previous</Button>
        {current} / {pages}
        <Button variant="outline" disabled={current >= pages} onClick={() => setPage(current + 1)}>Next</Button>
      </div>
    </section>
  );
}