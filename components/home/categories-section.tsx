import Link from 'next/link'
import { SectionHeading } from '@/components/site/section-heading'
import { CategoryGrid } from '@/components/categories/category-grid'
import { getCategories } from '@/lib/public'

export async function CategoriesSection() {
  const categories = await getCategories()
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="What we collect" title="Sorted streams, one pickup." description="Priced per kilogram, based on the weight recorded at collection." />
      <div className="mt-12"><CategoryGrid categories={categories.slice(0, 6)} /></div>
      <Link href="/waste-categories" className="mt-8 inline-block font-semibold text-forest underline">View all categories</Link>
    </section>
  )
}
