/* eslint-disable @next/next/no-img-element */
'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import type { Category } from '@/lib/public'

export function CategoryGrid({ categories }: { categories: Category[] }) {
  if (!categories.length) return <p className="py-8 text-center text-muted-foreground">No categories found.</p>
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((c) => (
        <article key={c._id} id={c._id} className="flex flex-col overflow-hidden rounded-3xl border border-border/70 bg-card">
          <img src={c.image} alt={c.name} className="aspect-4/3 w-full bg-muted object-cover" />
          <div className="flex flex-1 flex-col gap-2 p-5">
            <h3 className="font-display text-xl font-semibold">{c.name}</h3>
            <p className="text-sm font-bold text-forest">৳{c.pricePerKg.toFixed(2)} / kg</p>
            <p className="line-clamp-2 text-sm text-muted-foreground">{c.description}</p>
            <Dialog>
              <DialogTrigger render={<Button variant="outline" className="mt-auto self-start rounded-full" aria-label={`Learn more about ${c.name}`} />}>
                Learn more
              </DialogTrigger>
              <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                <img src={c.image} alt={c.name} className="aspect-video w-full rounded-xl object-cover" />
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl">{c.name}</DialogTitle>
                  <DialogDescription>{c.description}</DialogDescription>
                </DialogHeader>
                <p className="font-bold text-forest">৳{c.pricePerKg.toFixed(2)} / kg</p>
                {!!c.examples?.length && (
                  <div>
                    <h4 className="mb-1 text-sm font-semibold">Accepted items</h4>
                    <ul className="list-disc pl-5 text-sm">
                      {c.examples.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                  </div>
                )}
                <Button nativeButton={false} render={<Link href="/dashboard/request-pickup" />} className="rounded-full">
                  Request a pickup
                </Button>
              </DialogContent>
            </Dialog>
          </div>
        </article>
      ))}
    </div>
  )
}