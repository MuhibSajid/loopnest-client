"use client";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { call, card, field } from "@/lib/customer";

export type Field = { name: string; label: string; type?: "number" | "url" | "email" | "password" | "tel" | "list"; optional?: boolean; createOnly?: boolean };

export function Resource({ title, path, createPath, fields, canDelete = true }: { title: string; path: string; createPath?: string; fields: Field[]; canDelete?: boolean }) {
  const [list, setList] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const idOf = (x: any) => x._id ?? x.id;

  const load = useCallback(() => {
    call(`${path}?limit=100`).then((r) => setList(r.data)).catch((e) => toast.error(e.message));
  }, [path]);
  useEffect(load, [load]);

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
        {fields.filter((f) => !(editing && f.createOnly)).map((f) => (
          <input key={f.name} name={f.name} aria-label={f.label} placeholder={f.label} required={!f.optional} className={field}
            type={!f.type || f.type === "list" ? "text" : f.type} step={f.type === "number" ? "0.01" : undefined}
            defaultValue={Array.isArray(editing?.[f.name]) ? editing[f.name].join(", ") : editing?.[f.name] ?? ""} />
        ))}
        <div className="flex gap-2">
          <Button type="submit">{editing ? "Update" : "Add"}</Button>
          {editing && <Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel</Button>}
        </div>
      </form>
      {list.map((x) => (
        <div key={idOf(x)} className={`${card} flex flex-wrap items-center justify-between gap-2`}>
          <p className="text-sm"><b>{x.name}</b> · {x.email ?? x.city ?? x.location ?? `৳${x.pricePerKg}/kg`} · {x.isActive === false ? "Inactive" : "Active"}</p>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setEditing(x)}>Edit</Button>
            <Button variant="outline" onClick={() => run(() => call(`${path}/${idOf(x)}`, { method: "PATCH", body: JSON.stringify({ isActive: x.isActive === false }) }))}>
              {x.isActive === false ? "Activate" : "Deactivate"}
            </Button>
            {canDelete && <Button variant="destructive" onClick={() => window.confirm(`Delete ${x.name}?`) && run(() => call(`${path}/${idOf(x)}`, { method: "DELETE" }))}>Delete</Button>}
          </div>
        </div>
      ))}
    </section>
  );
}
