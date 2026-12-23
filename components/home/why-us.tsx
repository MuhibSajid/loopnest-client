import { CalendarCheck, CircleDollarSign, FileCheck2, ListChecks, ShieldCheck, Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/shared/reveal'
import { LoopRing } from '@/components/brand/loop-motif'
import { CategoryIcon } from '@/lib/icons'
import { categories } from '@/lib/data'

export function WhyUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-border/70 bg-mint/60 p-6 sm:p-10 lg:p-12">
        <div className="bg-dots pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative">
          <Reveal>
            <SectionHeading
              eyebrow="Why LoopNest"
              title={
                <>
                  Built for people who want to do the right thing — <span className="marker-lime">easily</span>.
                </>
              }
              description="No spreadsheets, no missed bins, no mystery fees. Just a clear loop from your doorstep back into the economy."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-6">
            <Reveal className="md:col-span-3 md:row-span-2">
              <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-forest p-6 text-cream sm:p-8">
                <LoopRing className="pointer-events-none absolute -right-10 -bottom-12 size-56 text-lime/15" strokeWidth={5} />
                <div className="relative flex flex-col gap-3">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-xs font-bold text-forest">
                    <Sparkles className="size-3.5" aria-hidden="true" />
                    All in one pickup
                  </span>
                  <h3 className="font-display text-2xl leading-tight font-bold text-balance sm:text-3xl">
                    One request, every material.
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-cream/75">
                    Mix plastic, paper, glass, metal, organic and e-waste in the same booking. Our operators
                    arrive with separate crates and weigh each stream on the spot.
                  </p>
                </div>
                <div className="relative grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {categories.map((category) => (
                    <div
                      key={category.id}
                      className="flex items-center gap-2 rounded-2xl border border-cream/10 bg-cream/5 px-3 py-2.5 text-sm font-medium"
                    >
                      <span className="flex size-7 items-center justify-center rounded-lg bg-lime/15 text-lime">
                        <CategoryIcon icon={category.icon} className="size-4" />
                      </span>
                      <span className="truncate">{category.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="md:col-span-3">
              <div className="flex h-full flex-col gap-4 rounded-3xl border border-border/70 bg-card p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold">Transparent per-kg pricing</h3>
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--sky)_16%,transparent)] text-[color-mix(in_oklab,var(--sky)_70%,var(--foreground))]">
                    <CircleDollarSign className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  You see the unit price before you book and the final fee after weighing. No hidden charges.
                </p>
                <div className="mt-auto flex flex-col gap-2">
                  {categories.slice(0, 3).map((category) => (
                    <div key={category.id} className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2 text-sm">
                      <span className="flex items-center gap-2 font-medium">
                        <CategoryIcon icon={category.icon} className="size-4 text-forest" />
                        {category.name}
                      </span>
                      <span className="font-semibold tabular-nums">${category.pricePerKg.toFixed(2)} / kg</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="md:col-span-3">
              <div className="flex h-full flex-col gap-4 rounded-3xl border border-border/70 bg-card p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold">Verified operators</h3>
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--success)_16%,transparent)] text-[color-mix(in_oklab,var(--success)_70%,var(--foreground))]">
                    <ShieldCheck className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Every operator is background-checked, trained on sorting standards and rated after each pickup.
                </p>
                <div className="mt-auto flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {['DO', 'SM', 'KM', 'PN'].map((initials, i) => (
                      <span
                        key={initials}
                        className="flex size-9 items-center justify-center rounded-full border-2 border-card text-[11px] font-bold text-forest"
                        style={{ backgroundColor: ['#C6F432', '#DDEBDD', '#F6D9C9', '#CFE6EF'][i] }}
                      >
                        {initials}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">4.8 / 5</span> average operator rating
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="md:col-span-2">
              <div className="flex h-full flex-col gap-3 rounded-3xl border border-border/70 bg-card p-6">
                <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <ListChecks className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold">Live status timeline</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Requested, approved, scheduled, collected, paid, completed — always know what happens next.
                </p>
                <div className="mt-auto flex items-center gap-1.5 pt-2" aria-hidden="true">
                  {['bg-sky', 'bg-lime', 'bg-[#5B6FD6]', 'bg-[#2A9D8F]', 'bg-[#E0A030]', 'bg-forest'].map((c, i) => (
                    <span key={i} className={`h-1.5 flex-1 rounded-full ${c}`} />
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="md:col-span-2">
              <div className="flex h-full flex-col gap-3 rounded-3xl border border-border/70 bg-lime/35 p-6">
                <span className="flex size-10 items-center justify-center rounded-xl bg-forest text-lime">
                  <FileCheck2 className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold">Recycling receipts</h3>
                <p className="text-sm leading-relaxed text-foreground/70">
                  After sorting you get a receipt: how many kg were recycled, composted or safely disposed of.
                </p>
                <div className="mt-auto rounded-xl border border-forest/15 bg-card/80 px-3 py-2 text-xs">
                  <div className="flex items-center justify-between font-semibold">
                    <span>LN-2026-0184</span>
                    <span className="text-forest">15.6 kg recycled</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-[87%] rounded-full bg-forest" />
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="md:col-span-2">
              <div className="flex h-full flex-col gap-3 rounded-3xl border border-border/70 bg-card p-6">
                <span className="flex size-10 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--terracotta)_16%,transparent)] text-[color-mix(in_oklab,var(--terracotta)_70%,var(--foreground))]">
                  <CalendarCheck className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold">Same-week pickups</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Book today and choose a morning, afternoon or evening slot — most areas are served within 48 hours.
                </p>
                <div className="mt-auto flex gap-1.5" aria-hidden="true">
                  {['M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                    <span
                      key={i}
                      className={`flex h-8 flex-1 items-center justify-center rounded-lg text-xs font-bold ${
                        i === 3 ? 'bg-forest text-lime' : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {day}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
