import Image from 'next/image'
import { Lightbulb, Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/shared/reveal'
import { awarenessFacts, awarenessTips } from '@/lib/data'

export function Awareness() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Recycling awareness"
          title={
            <>
              Small habits. <span className="text-forest/50">Big loops.</span>
            </>
          }
          description="Most recycling fails at the sorting stage. A few minutes of care at home keeps whole batches out of landfill."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_1fr]">
        <Reveal>
          <div className="relative h-full overflow-hidden rounded-[2rem] border border-border/70 bg-card">
            <Image
              src="/images/awareness-sort.webp"
              alt="Hand-drawn sorting guide showing four colour-coded bins with bottles, paper, jars, cans and food scraps"
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="h-full min-h-72 w-full object-cover"
            />
            <span className="sticker absolute top-5 left-5 rotate-[-4deg]">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Sort it right
            </span>
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-cream/95 p-4 text-sm text-forest shadow-lg backdrop-blur">
              <p className="font-semibold">The 3-second rule</p>
              <p className="mt-0.5 text-forest/75">
                Empty it, rinse it, drop it in the right crate. That&apos;s the whole job.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {awarenessFacts.map((fact, index) => (
            <Reveal key={fact.title} delay={index * 0.06}>
              <div className="flex h-full flex-col gap-2 rounded-3xl border border-border/70 bg-card p-5">
                <p className="font-display text-4xl leading-none font-bold tracking-tight text-forest">
                  {fact.stat}
                </p>
                <p className="text-sm font-semibold text-foreground">{fact.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{fact.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="relative h-full overflow-hidden rounded-[2rem] border border-border/70 bg-mint/60">
            <Image
              src="/images/awareness-loop.webp"
              alt="Hand-drawn circular economy loop connecting a home, a collection truck, a sorting worker and a fresh product"
              width={1000}
              height={1000}
              sizes="(min-width: 1024px) 420px, 100vw"
              className="h-full min-h-64 w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col gap-5 rounded-[2rem] border border-border/70 bg-card p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-lime text-forest">
                <Lightbulb className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold">Five tips that make a difference</h3>
                <p className="text-sm text-muted-foreground">Pin these to the fridge — future you will thank you.</p>
              </div>
            </div>
            <ol className="flex flex-col gap-3">
              {awarenessTips.map((tip, index) => (
                <li key={tip.title} className="flex items-start gap-3 rounded-2xl bg-muted/50 p-3.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-forest font-display text-xs font-bold text-lime">
                    {index + 1}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm font-semibold">{tip.title}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{tip.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
