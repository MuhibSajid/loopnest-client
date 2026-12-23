import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/shared/reveal'
import { categories } from '@/lib/data'

export function CategoriesSection() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="What we collect"
          title={
            <>
              Six streams. <span className="text-forest/50">One simple pickup.</span>
            </>
          }
          description="Choose every material in a single request. We bring the crates, weigh each stream separately and price it per kilogram."
          action={
            <Button variant="outline" className="rounded-full" render={<Link href="/waste-categories" />}>
              View all categories
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          }
        />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <Reveal key={category.id} delay={index * 0.06}>
            <Link
              href={`/waste-categories#${category.slug}`}
              className="lift group flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card text-card-foreground"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={category.image}
                  alt={`Sorted ${category.name.toLowerCase()} waste ready for collection`}
                  width={800}
                  height={600}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-cream/95 px-3 py-1 text-xs font-bold text-forest shadow-sm backdrop-blur">
                  ৳{category.pricePerKg.toFixed(2)} / kg
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="font-display text-xl font-semibold tracking-tight">{category.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{category.short}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-forest">
                  Learn More
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
