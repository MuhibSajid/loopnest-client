import { MapPinned, Recycle, Scale, Users } from 'lucide-react'
import { Counter, Reveal } from '@/components/shared/reveal'
import { LoopRing } from '@/components/brand/loop-motif'

const stats = [
  { label: 'kg collected', value: 1284500, icon: Scale, compact: true, decimals: 2, suffix: '' },
  { label: 'kg recycled', value: 1092000, icon: Recycle, compact: true, decimals: 2, suffix: '' },
  { label: 'customers', value: 12400, icon: Users, compact: false, decimals: 0, suffix: '+' },
  { label: 'areas served', value: 38, icon: MapPinned, compact: false, decimals: 0, suffix: '' },
]

export function Impact() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-forest px-6 py-12 text-cream sm:px-10 lg:px-14 lg:py-16">
          <LoopRing className="pointer-events-none absolute -top-20 -right-16 size-80 text-lime/10" strokeWidth={5} />
          <LoopRing className="pointer-events-none absolute -bottom-24 -left-16 size-72 text-cream/5" strokeWidth={5} />
          <div className="relative flex flex-col gap-10">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div className="flex max-w-xl flex-col gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-lime uppercase">
                  <span className="h-px w-6 bg-lime/50" aria-hidden="true" />
                  Our impact so far
                </span>
                <h2 className="font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]">
                  Every pickup adds up to a <span className="text-lime">real loop</span>.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-cream/70">
                Numbers are updated monthly from verified weigh-ins and partner recycling reports.
              </p>
            </div>

            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 0.08}>
                  <div className="flex flex-col gap-3 border-t border-cream/15 pt-5">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-lime/15 text-lime">
                      <stat.icon className="size-5" aria-hidden="true" />
                    </span>
                    <dd className="font-display text-4xl leading-none font-bold tracking-tight text-lime lg:text-5xl">
                      <Counter
                        value={stat.value}
                        compact={stat.compact}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                      />
                    </dd>
                    <dt className="text-sm font-medium tracking-wide text-cream/70 uppercase">{stat.label}</dt>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
