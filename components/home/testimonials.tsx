import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Quote, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/shared/reveal'
import { LoopRing } from '@/components/brand/loop-motif'
import { testimonials } from '@/lib/data'

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Loved by neighbours"
          title={
            <>
              People who <span className="marker-lime">closed the loop</span>.
            </>
          }
          description="Real notes from households, cafés and building managers who swapped bin night for a simple pickup."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.name} delay={index * 0.08}>
            <figure className="lift flex h-full flex-col gap-5 rounded-3xl border border-border/70 bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl bg-lime text-forest">
                  <Quote className="size-5" aria-hidden="true" />
                </span>
                <div className="flex" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-lime text-forest" aria-hidden="true" />
                  ))}
                </div>
              </div>
              <blockquote className="flex-1 text-base leading-relaxed text-pretty text-foreground/85">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t border-border/70 pt-4">
                <Avatar className="size-11">
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                  <AvatarFallback className="bg-mint text-sm font-semibold text-forest">
                    {testimonial.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-forest text-cream">
          <LoopRing className="pointer-events-none absolute -top-24 -left-20 size-80 text-lime/10" strokeWidth={5} />
          <div className="relative grid items-center gap-8 p-8 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:p-14">
            <div className="flex flex-col items-start gap-5">
              <span className="sticker rotate-[-2deg] border-lime text-lime shadow-[3px_3px_0_0_color-mix(in_oklab,var(--lime)_45%,transparent)]">
                Ready when you are
              </span>
              <h2 className="font-display text-3xl leading-[1.02] font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                Ready to close the loop?
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-cream/75">
                Book your first pickup in under two minutes. We&apos;ll handle the sorting, the weighing and the
                paperwork — you get a cleaner home and a receipt that proves it.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="h-12 rounded-full px-6 text-base font-semibold" render={<Link href="/dashboard/request" />}>
                  Request Waste Pickup
                  <ArrowRight data-icon="inline-end" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-cream/30 bg-transparent px-6 text-base font-semibold text-cream hover:bg-cream/10 hover:text-cream"
                  render={<Link href="/register" />}
                >
                  Create an account
                </Button>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="rotate-[2deg] overflow-hidden rounded-[2rem] border-4 border-lime/80 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)]">
                <Image
                  src="/images/hero-banner.webp"
                  alt="LoopNest collection truck and colour-coded bins on a sunny residential street"
                  width={1200}
                  height={750}
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 rotate-[-4deg] rounded-2xl bg-cream px-4 py-3 text-forest shadow-xl">
                <p className="font-display text-lg leading-none font-bold">24h</p>
                <p className="text-[11px] text-forest/70">average approval time</p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
