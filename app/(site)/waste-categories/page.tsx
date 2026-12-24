import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Scale, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHero } from '@/components/site/page-hero'
import { CtaBanner } from '@/components/site/cta-banner'
import { CategoryGrid } from '@/components/categories/category-grid'
import { getCategories } from '@/lib/public'
import { Reveal } from '@/components/shared/reveal'

export const metadata: Metadata = {
  title: 'Waste Categories',
  description:
    'See what LoopNest collects — plastic, paper, glass, metal, organic and e-waste — with accepted examples and transparent per-kg pricing.',
}

const notes = [
  { icon: Scale, title: 'Per-kg pricing', body: 'Pay only for the weight we record on site.' },
  { icon: ShieldCheck, title: 'Rinse and separate', body: 'A quick rinse and keeping materials apart keeps recycling rates high.' },
  { icon: Sparkles, title: 'Mix categories', body: 'Add several categories to a single pickup request.' },
]

export default async function CategoriesPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? '').trim()
  const categories = (await getCategories()).filter((c) => c.name.toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <PageHero
        eyebrow="Waste categories"
        title={
          <>
            Know exactly what goes <span className="marker-lime">where</span>.
          </>
        }
        description="Each material has its own per-kg rate. See accepted examples below."
      >
        <Button size="lg" className="h-12 rounded-full px-6 text-base font-semibold" render={<Link href="/dashboard/request-pickup" />}>
          Request Pickup
          <ArrowRight data-icon="inline-end" />
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-12 rounded-full border-forest/25 bg-card px-6 text-base font-semibold"
          render={<Link href="/services" />}
        >
          Compare services
        </Button>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {notes.map((note, index) => (
            <Reveal key={note.title} delay={index * 0.06}>
              <div className="flex items-start gap-3 rounded-3xl border border-border/70 bg-card p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-forest text-lime">
                  <note.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-semibold">{note.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{note.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <form className="mb-6"><input name="q" defaultValue={q} aria-label="Search categories" placeholder="Search categories" className="h-11 w-full rounded-xl border border-input bg-card px-3 text-sm" /></form>
        <CategoryGrid categories={categories} />
      </section>

      <CtaBanner
        title="Have a mix of materials?"
        description="Add several categories to one request — we’ll bring separate crates and weigh each stream on site."
      />
    </>
  )
}
