import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Compass, HandHeart, Leaf, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHero } from '@/components/site/page-hero'
import { CtaBanner } from '@/components/site/cta-banner'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/shared/reveal'
import { LoopDivider, LoopRing } from '@/components/brand/loop-motif'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'LoopNest is on a mission to make recycling the easiest chore in the house — transparent pricing, verified operators and a receipt for every pickup.',
}

const values = [
  {
    icon: ShieldCheck,
    title: 'Transparent by default',
    body: 'Every kilogram is weighed in front of you and every fee is itemised. No hidden charges, no guesswork.',
  },
  {
    icon: Leaf,
    title: 'Circularity by design',
    body: 'We only accept materials our partner facilities can genuinely recycle — and we publish where each batch goes.',
  },
  {
    icon: HandHeart,
    title: 'Fair for operators',
    body: 'Collectors are trained, equipped and paid fairly. Good recycling starts with good jobs.',
  },
  {
    icon: Users,
    title: 'Community first',
    body: 'Neighbourhood workshops, school drives and compost give-backs keep the loop local.',
  },
]


export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About LoopNest"
        title={
          <>
            We&apos;re building the shortest distance between your bin and its <span className="marker-lime">next life</span>.
          </>
        }
        description="LoopNest started with a simple frustration: recycling was supposed to be easy, yet most of us were guessing what to sort, when to put it out and whether it actually got recycled. So we built a doorstep service that answers all three."
      >
        <Button size="lg" className="h-12 rounded-full px-6 text-base font-semibold" render={<Link href="/services" />}>
          Explore our services
          <ArrowRight data-icon="inline-end" />
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-12 rounded-full border-forest/25 bg-card px-6 text-base font-semibold"
          render={<Link href="/waste-categories" />}
        >
          See what we collect
        </Button>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="relative overflow-hidden rounded-[2.5rem] border border-border/70 bg-card p-2">
            <Image
              src="/images/about-story.webp"
              alt="LoopNest operators sorting colour-coded crates at the Greenfield sorting hub"
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover"
            />
          </Reveal>

          <div className="flex flex-col justify-between gap-6">
            <Reveal delay={0.08} className="flex flex-col gap-4">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-forest uppercase">
                <span className="h-px w-6 bg-forest/40" aria-hidden="true" />
                Our mission
              </span>
              <h2 className="font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance sm:text-4xl">
                Make the circular choice the <span className="marker-lime">easiest</span> one.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                We believe people don&apos;t need to be lectured into recycling — they need a service that fits into
                their week. So we pick up from the doorstep, sort at certified facilities and show you the result in
                plain numbers.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                Every pickup ends with a recycling receipt: how much was collected, how much was actually recycled and
                where it went. That&apos;s the loop we want to make visible.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-forest p-5 text-cream">
                  <Compass className="size-5 text-lime" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold">Our vision</p>
                  <p className="mt-1 text-sm leading-relaxed text-cream/75">
                    A city where nothing recyclable ever reaches a landfill.
                  </p>
                </div>
                <div className="rounded-3xl bg-mint p-5 text-forest">
                  <Sparkles className="size-5" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold">Our promise</p>
                  <p className="mt-1 text-sm leading-relaxed text-forest/75">
                    Honest weights, fair prices and a receipt for every pickup.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>


      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="What we stand for"
          title={
            <>
              Values that keep the loop <span className="marker-lime">honest</span>
            </>
          }
          description="Four principles guide every route we plan, every price we set and every partner we choose."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 0.07}>
              <div className="lift flex h-full flex-col gap-4 rounded-3xl border border-border/70 bg-card p-6">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-forest text-lime">
                  <value.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl leading-tight font-semibold">{value.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{value.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <LoopDivider className="pb-4" />


      <CtaBanner
        title="Join us in closing the loop"
        description="Whether you have one bag of bottles or a whole office to sort, we’ll make the pickup fit your week."
      />
    </>
  )
}
