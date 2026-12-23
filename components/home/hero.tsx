import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock3, Leaf, Recycle, ShieldCheck, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { LoopRing } from '@/components/brand/loop-motif'
import { Reveal } from '@/components/shared/reveal'
import { categories } from '@/lib/data'

const marqueeItems = [...categories.map((c) => c.name), 'Same-week pickups', 'Recycling receipts']

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--lime)_28%,transparent),transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div className="flex flex-col items-start gap-6">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <span className="sticker -rotate-2">
                  <Leaf className="size-3.5 text-forest" aria-hidden="true" />
                  Collect. Sort. Reloop.
                </span>
                <span className="text-sm font-medium text-muted-foreground">
                  Doorstep recycling in Maple City &amp; Port Vale
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="font-display text-5xl leading-[0.95] font-bold tracking-tight text-balance text-foreground sm:text-6xl lg:text-7xl">
                Waste isn&apos;t the end. It&apos;s the <span className="marker-lime">next loop</span>.
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
                LoopNest picks up your sorted recyclables from the doorstep, weighs them on the spot and shows
                you exactly what got a second life — with transparent per-kg pricing and a receipt for every
                pickup.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button size="lg" className="h-12 rounded-full px-6 text-base font-semibold" render={<Link href="/dashboard/request" />}>
                  Request Waste Pickup
                  <ArrowRight data-icon="inline-end" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-forest/25 bg-card px-6 text-base font-semibold"
                  render={<Link href="/services" />}
                >
                  Explore Services
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {['/images/avatar-1.webp', '/images/avatar-2.webp', '/images/avatar-3.webp'].map((src) => (
                      <Avatar key={src} className="size-9 ring-2 ring-background">
                        <AvatarImage src={src} alt="" />
                        <AvatarFallback className="bg-mint text-xs text-forest">LN</AvatarFallback>
                      </Avatar>
                    ))}
                    <span className="flex size-9 items-center justify-center rounded-full bg-forest text-[11px] font-semibold text-lime ring-2 ring-background">
                      12k+
                    </span>
                  </div>
                  <p className="text-sm leading-snug text-muted-foreground">
                    <span className="font-semibold text-foreground">12,400+</span> homes &amp; businesses
                    <br />
                    relooping every week
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-lime text-forest" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">4.9</span> average rating
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} y={32} className="relative">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <LoopRing
                className="pointer-events-none absolute -top-12 -right-10 size-44 animate-spin-slower text-forest/10 sm:size-56"
                strokeWidth={5}
              />
              <div
                className="pointer-events-none absolute -bottom-10 -left-8 size-40 rounded-full bg-lime/50 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[2.5rem] border-[6px] border-card bg-card shadow-[0_40px_80px_-36px_rgba(15,61,46,0.55)]">
                <Image
                  src="/images/hero-banner.webp"
                  alt="A LoopNest collection truck parked on a leafy street beside four colour-coded recycling bins and a friendly collector"
                  width={1200}
                  height={750}
                  priority
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest/50 to-transparent" aria-hidden="true" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-cream/95 px-3 py-1.5 text-xs font-semibold text-forest shadow-lg backdrop-blur">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-forest/50" />
                    <span className="relative inline-flex size-2 rounded-full bg-forest" />
                  </span>
                  3 pickups happening near you right now
                </div>
              </div>

              <div className="animate-float absolute -top-5 -left-3 rotate-[-6deg] rounded-2xl border border-border bg-card px-4 py-3 shadow-[0_18px_36px_-18px_rgba(15,61,46,0.5)] sm:-left-8">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-forest text-lime">
                    <Recycle className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-lg leading-none font-bold text-foreground">4.2 t</p>
                    <p className="text-[11px] text-muted-foreground">collected this week</p>
                  </div>
                </div>
              </div>

              <div className="animate-float-delayed absolute -right-2 bottom-16 rotate-[4deg] rounded-2xl border border-border bg-card px-4 py-3 shadow-[0_18px_36px_-18px_rgba(15,61,46,0.5)] sm:-right-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-lime text-forest">
                    <ShieldCheck className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-lg leading-none font-bold text-foreground">98%</p>
                    <p className="text-[11px] text-muted-foreground">diverted from landfill</p>
                  </div>
                </div>
                <div className="mt-2 h-1.5 w-36 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[98%] rounded-full bg-forest" />
                </div>
              </div>

              <div className="animate-float absolute -top-4 right-4 rotate-[5deg] rounded-full border-2 border-forest bg-lime px-3.5 py-1.5 text-xs font-bold text-forest shadow-[3px_3px_0_0_var(--forest)] sm:right-10">
                <span className="flex items-center gap-1.5">
                  <Clock3 className="size-3.5" aria-hidden="true" />
                  Pickup in 24h
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative border-y border-forest/10 bg-forest py-4 text-cream">
        <div className="flex w-max animate-marquee items-center gap-8 pr-8">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-8 text-sm font-semibold tracking-[0.18em] uppercase">
              {item}
              <Leaf className="size-4 text-lime" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
