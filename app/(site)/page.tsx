import { Hero } from '@/components/home/hero'
import { CategoriesSection } from '@/components/home/categories-section'
import { WhyUs } from '@/components/home/why-us'
import { HowItWorks } from '@/components/home/how-it-works'
import { Awareness } from '@/components/home/awareness'
import { ExtraSections } from '@/components/home/extra-sections'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoriesSection />
      <WhyUs />
      <HowItWorks />
      <Awareness />
      <ExtraSections />
    </>
  )
}