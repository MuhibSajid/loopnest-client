import Link from 'next/link'
import { ArrowRight, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LoopRing } from '@/components/brand/loop-motif'
import { Reveal } from '@/components/shared/reveal'

export function CtaBanner({
  title = 'Ready to close the loop at your doorstep?',
  description = 'Book a pickup in under two minutes. We weigh everything on site and send you a recycling receipt for every kilogram.',
  primaryLabel = 'Request Waste Pickup',
  primaryHref = '/dashboard/request-pickup',
  secondaryLabel = 'Create an account',
  secondaryHref = '/register',
}: {
  title?: string
  description?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-forest px-6 py-12 text-cream sm:px-10 lg:px-14 lg:py-16">
          <LoopRing className="pointer-events-none absolute -top-24 -right-16 size-80 text-lime/10" strokeWidth={5} />
          <LoopRing className="pointer-events-none absolute -bottom-28 -left-20 size-72 text-cream/5" strokeWidth={5} />
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-4">
              <span className="sticker rotate-[-2deg] border-lime text-lime shadow-[3px_3px_0_0_color-mix(in_oklab,var(--lime)_45%,transparent)]">
                <Leaf className="size-3.5" aria-hidden="true" />
                Collect. Sort. Reloop.
              </span>
              <h2 className="font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]">
                {title}
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-cream/75">{description}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
              <Button
                size="lg"
                className="h-12 rounded-full px-6 text-base font-semibold"
                render={<Link href={primaryHref} />}
              >
                {primaryLabel}
                <ArrowRight data-icon="inline-end" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-cream/25 bg-transparent px-6 text-base font-semibold text-cream hover:bg-cream/10 hover:text-cream"
                render={<Link href={secondaryHref} />}
              >
                {secondaryLabel}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
