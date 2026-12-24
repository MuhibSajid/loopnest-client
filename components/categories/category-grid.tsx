/* eslint-disable @next/next/no-img-element */
import type { Category } from '@/lib/public'

export function CategoryGrid({ categories }: { categories: Category[] }) {
  if (!categories.length) return <p className="py-8 text-center text-muted-foreground">No categories found.</p>
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((c) => (
        <article key={c._id} className="flex flex-col overflow-hidden rounded-3xl border border-border/70 bg-card">
          <img src={c.image} alt={c.name} className="aspect-[4/3] w-full bg-muted object-cover" />
          <div className="flex flex-col gap-2 p-5">
            <h3 className="font-display text-xl font-semibold">{c.name}</h3>
            <p className="text-sm font-bold text-forest">৳{c.pricePerKg.toFixed(2)} / kg</p>
            <p className="text-sm text-muted-foreground">{c.description}</p>
            {c.examples?.length ? <p className="text-xs text-muted-foreground">Examples: {c.examples.join(', ')}</p> : null}
          </div>
        </article>
      ))}
    </div>
  )
}
