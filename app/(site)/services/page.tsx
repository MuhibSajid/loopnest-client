import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CalendarClock, Check, ClipboardList, PackageCheck, Scale, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHero } from '@/components/site/page-hero'
import { CtaBanner } from '@/components/site/cta-banner'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/shared/reveal'
import { LoopRing } from '@/components/brand/loop-motif'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Household pickups, business collections and bulk clear-outs — LoopNest collects, weighs and recycles with transparent per-kg pricing.',
}

const services = [
  { id: 'household', name: 'Household Pickup', tagline: 'For homes and apartments', image: '/images/service-household.webp',
    description: 'Request a doorstep pickup for everyday recyclables. The operator records the actual weight on collection.',
    features: ['Choose your date and time slot', 'Multiple categories per request', 'Live status timeline'] },
  { id: 'business', name: 'Business & Office', tagline: 'For cafés, offices and shops', image: '/images/service-business.webp',
    description: 'Clear paper, plastic, glass and metal from your workplace with a pickup request whenever you need one.',
    features: ['Pickup on request', 'Price per kg', 'Payment history'] },
  { id: 'bulk', name: 'Bulk Collection', tagline: 'For moves and clear-outs', image: '/images/service-bulk.webp',
    description: 'Send larger volumes of accepted categories in a single request, with a photo for each item.',
    features: ['Up to 10 items per request', 'Photos of your waste', 'Final fee by actual weight'] },
]

const steps = [
  { icon: ClipboardList, title: 'Tell us what you have', body: 'Pick your categories and an estimated weight in the request wizard.' },
  { icon: CalendarClock, title: 'Choose a slot', body: 'Pick the date and time slot that suits you.' },
  { icon: Truck, title: 'We collect', body: 'A trained operator arrives, weighs on site and records proof.' },
  { icon: Scale, title: 'Pay for what we weigh', body: 'Your final fee uses the actual weight, not the estimate.' },
  { icon: PackageCheck, title: 'Get your receipt', body: 'See how much was recycled and where it went.' },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Pickups that fit <span className="marker-lime">your</span> week.
          </>
        }
        description="From a single bag of bottles to a full office fit-out, choose the service that matches your volume — every pickup is weighed on collection."
      >
        <Button size="lg" className="h-12 rounded-full px-6 text-base font-semibold" render={<Link href="/dashboard/request-pickup" />}>
          Request Pickup
          <ArrowRight data-icon="inline-end" />
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-12 rounded-full border-forest/25 bg-card px-6 text-base font-semibold"
          render={<Link href="/waste-categories" />}
        >
          Browse categories
        </Button>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.08}>
              <article className="lift flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-border/70 bg-card">
                <div className="relative m-2 overflow-hidden rounded-[1.8rem]">
                  <Image
                    src={service.image}
                    alt={`${service.name} — ${service.tagline}`}
                    width={900}
                    height={675}
                    sizes="(min-width: 1024px) 400px, 100vw"
                    className="aspect-4/3 w-full object-cover"
                  />
                  <span className="sticker absolute top-4 left-4 -rotate-2 bg-card">{service.tagline}</span>
                </div>
                <div className="flex flex-1 flex-col gap-4 px-6 pt-3 pb-6">
                  <h2 className="font-display text-2xl leading-tight font-bold">{service.name}</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                  <ul className="flex flex-col gap-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <span className="flex size-5 items-center justify-center rounded-full bg-lime text-forest">
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="mt-auto h-11 w-full rounded-full text-sm font-semibold"
                    render={<Link href="/dashboard/request-pickup" />}
                  >
                    Request Pickup
                    <ArrowRight data-icon="inline-end" />
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest py-16 text-cream lg:py-24">
        <LoopRing className="pointer-events-none absolute -top-24 -left-20 size-80 text-lime/10" strokeWidth={5} />
        <LoopRing className="pointer-events-none absolute -right-24 -bottom-28 size-96 text-cream/5" strokeWidth={5} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-lime uppercase">
              <span className="h-px w-6 bg-lime/50" aria-hidden="true" />
              How every service works
            </span>
            <h2 className="font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance sm:text-4xl">
              One simple loop, whichever service you need.
            </h2>
          </div>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <li className="flex h-full flex-col gap-3 rounded-3xl border border-cream/10 bg-cream/5 p-5">
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-lime text-forest">
                      <step.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm font-bold text-lime/70">Step {index + 1}</span>
                  </div>
                  <h3 className="font-display text-lg leading-tight font-semibold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-cream/70">{step.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Good to know"
          title={
            <>
              Questions we hear <span className="marker-lime">most</span>
            </>
          }
          description="Everything about pricing, timing and what happens to your waste after pickup."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[
            {
              q: 'How is the price calculated?',
              a: 'Each category has its own per-kg rate in taka. The final fee uses the actual weight recorded on site.',
            },
            {
              q: 'What if I estimate the weight wrong?',
              a: 'No problem. Your estimate is only used for the approval step. After collection, the operator records the actual weight per category and your final fee is recalculated automatically.',
            },
            {
              q: 'Which areas do you serve?',
              a: 'The areas we serve are listed in the pickup request form. You can also ask the LoopNest Assistant.',
            },
            {
              q: 'What happens to my waste?',
              a: 'It is sorted into recyclable and non-recyclable portions and sent to a recycling center. Your request details show the split.',
            },
          ].map((item, index) => (
            <Reveal key={item.q} delay={index * 0.05}>
              <div className="flex h-full flex-col gap-2 rounded-3xl border border-border/70 bg-card p-6">
                <h3 className="font-display text-lg font-semibold">{item.q}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Not sure which service fits?"
        description="Start with a household pickup — you can add as many categories as you need."
      />
    </>
  )
}