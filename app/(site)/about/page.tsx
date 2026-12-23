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
import { team } from '@/lib/data'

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

const milestones = [
  {
    year: '2023',
    title: 'A garage, a scale and a van',
    body: 'Amara and Daniel started collecting glass and cardboard for 40 households in Greenfield.',
  },
  {
    year: '2024',
    title: 'The first sorting hub',
    body: 'We partnered with GreenLoop Materials Recovery Facility and launched per-kg pricing.',
  },
  {
    year: '2025',
    title: 'Five areas, three cities',
    body: 'LoopNest expanded to Riverside, Old Town, Harbor District and Maple Heights.',
  },
  {
    year: '2026',
    title: '1.28M kg and counting',
    body: 'More than 12,400 homes and businesses now reloop with us every week.',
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
            <div className="absolute bottom-6 left-6 max-w-[15rem] rotate-[-2deg] rounded-2xl border-2 border-forest bg-lime px-4 py-3 text-forest shadow-[4px_4px_0_0_var(--forest)]">
              <p className="font-display text-2xl leading-none font-bold">98%</p>
              <p className="text-xs font-semibold">of collected waste diverted from landfill</p>
            </div>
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

      <section className="relative overflow-hidden bg-mint/50 py-16 lg:py-24">
        <LoopRing className="pointer-events-none absolute -top-24 -right-24 size-80 text-forest/8" strokeWidth={5} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our story"
            title={
              <>
                From one van to a <span className="marker-lime">city-wide loop</span>
              </>
            }
            description="Four years, five neighbourhoods and a lot of crates later — the mission hasn’t changed."
          />
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {milestones.map((milestone, index) => (
              <Reveal key={milestone.year} delay={index * 0.07}>
                <li className="flex h-full flex-col gap-3 rounded-3xl border border-border/70 bg-card p-6">
                  <span className="sticker w-fit -rotate-2">{milestone.year}</span>
                  <h3 className="font-display text-xl leading-tight font-semibold">{milestone.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{milestone.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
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

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Meet the team"
          title={
            <>
              The people behind the <span className="marker-lime">pickups</span>
            </>
          }
          description="A small crew of logistics nerds, sustainability specialists and community organisers."
          align="center"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.07}>
              <article className="lift flex h-full flex-col overflow-hidden rounded-[2rem] border border-border/70 bg-card">
                <div className="relative m-2 overflow-hidden rounded-[1.6rem]">
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}, ${member.role} at LoopNest`}
                    width={600}
                    height={600}
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 px-5 pt-2 pb-6">
                  <h3 className="font-display text-xl font-semibold">{member.name}</h3>
                  <p className="text-xs font-bold tracking-[0.16em] text-forest uppercase">{member.role}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Join 12,400+ neighbours closing the loop"
        description="Whether you have one bag of bottles or a whole office to sort, we’ll make the pickup fit your week."
      />
    </>
  )
}
