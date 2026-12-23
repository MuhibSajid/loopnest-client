'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, Info, Leaf, Recycle, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Reveal } from '@/components/shared/reveal'
import { CategoryIcon } from '@/lib/icons'
import { categories, formatCurrency, type Category } from '@/lib/data'

export function CategoryExplorer() {
  const [selected, setSelected] = useState<Category | null>(null)

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <Reveal key={category.id} delay={(index % 3) * 0.07}>
            <article
              id={category.slug}
              className="lift flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[2.25rem] border border-border/70 bg-card"
            >
              <div className="relative m-2 overflow-hidden rounded-[1.8rem]">
                <Image
                  src={category.image}
                  alt={`${category.name} recyclables prepared for a LoopNest pickup`}
                  width={900}
                  height={675}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
                <span
                  className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-white shadow-sm"
                  style={{ backgroundColor: category.color }}
                >
                  <CategoryIcon icon={category.icon} className="size-3.5" />
                  {category.name}
                </span>
                <span className="sticker absolute right-4 bottom-4 rotate-2 bg-card">
                  {formatCurrency(category.pricePerKg)} / kg
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3 px-6 pt-3 pb-6">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-2xl leading-tight font-bold">{category.name}</h2>
                  <span className="shrink-0 rounded-full bg-mint px-2.5 py-1 text-xs font-semibold text-forest">
                    {Math.round(category.recyclableShare * 100)}% recyclable
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{category.short}</p>

                <div className="flex flex-wrap gap-1.5">
                  {category.examples.slice(0, 3).map((example) => (
                    <span
                      key={example}
                      className="rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground/80"
                    >
                      {example}
                    </span>
                  ))}
                  {category.examples.length > 3 && (
                    <span className="rounded-full border border-dashed border-border px-2.5 py-1 text-xs text-muted-foreground">
                      +{category.examples.length - 3} more
                    </span>
                  )}
                </div>

                <div className="mt-auto flex items-center gap-2 pt-3">
                  <Button
                    className="h-10 flex-1 rounded-full text-sm font-semibold"
                    render={<Link href={`/dashboard/request?category=${category.id}`} />}
                  >
                    Request Pickup
                    <ArrowRight data-icon="inline-end" />
                  </Button>
                  <Button
                    variant="outline"
                    className="h-10 rounded-full border-forest/20 px-4 text-sm font-semibold"
                    onClick={() => setSelected(category)}
                  >
                    Details
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto rounded-3xl p-0 sm:max-w-2xl">
          {selected && (
            <>
              <div className="relative">
                <Image
                  src={selected.image}
                  alt={`${selected.name} recyclables`}
                  width={1200}
                  height={600}
                  className="aspect-[2/1] w-full rounded-t-3xl object-cover"
                />
                <div className="absolute inset-0 rounded-t-3xl bg-gradient-to-t from-forest/80 via-forest/10 to-transparent" />
                <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex size-12 items-center justify-center rounded-2xl text-white shadow-lg"
                      style={{ backgroundColor: selected.color }}
                    >
                      <CategoryIcon icon={selected.icon} className="size-6" />
                    </span>
                    <div>
                      <DialogTitle className="font-display text-2xl font-bold text-cream">
                        {selected.name}
                      </DialogTitle>
                      <DialogDescription className="text-sm text-cream/80">{selected.short}</DialogDescription>
                    </div>
                  </div>
                  <span className="sticker rotate-2 bg-lime text-forest">
                    {formatCurrency(selected.pricePerKg)} / kg
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-5 p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">{selected.description}</p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-border/70 bg-mint/50 p-4">
                    <p className="flex items-center gap-2 text-sm font-semibold text-forest">
                      <Check className="size-4" aria-hidden="true" />
                      Accepted
                    </p>
                    <ul className="mt-3 flex flex-col gap-2">
                      {selected.examples.map((example) => (
                        <li key={example} className="flex items-start gap-2 text-sm text-foreground/85">
                          <Leaf className="mt-0.5 size-3.5 shrink-0 text-forest" aria-hidden="true" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-border/70 bg-[color-mix(in_oklab,var(--terracotta)_8%,var(--card))] p-4">
                    <p className="flex items-center gap-2 text-sm font-semibold text-destructive">
                      <X className="size-4" aria-hidden="true" />
                      Not accepted
                    </p>
                    <ul className="mt-3 flex flex-col gap-2">
                      {selected.notAccepted.map((example) => (
                        <li key={example} className="flex items-start gap-2 text-sm text-foreground/85">
                          <X className="mt-0.5 size-3.5 shrink-0 text-destructive" aria-hidden="true" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-border/70 bg-background p-4 text-sm text-muted-foreground">
                  <Info className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
                  <p className="leading-relaxed">
                    About <span className="font-semibold text-foreground">{Math.round(selected.recyclableShare * 100)}%</span>{' '}
                    of collected {selected.name.toLowerCase()} is recycled.
                  </p>
                </div>
              </div>

              <DialogFooter className="mx-0 mb-0 rounded-b-3xl border-t border-border/70 bg-muted/40 p-4">
                <Button
                  variant="outline"
                  className="h-10 rounded-full"
                  onClick={() => setSelected(null)}
                >
                  Close
                </Button>
                <Button
                  className="h-10 rounded-full px-5 font-semibold"
                  render={<Link href={`/dashboard/request?category=${selected.id}`} />}
                >
                  <Recycle data-icon="inline-start" />
                  Request Pickup
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
