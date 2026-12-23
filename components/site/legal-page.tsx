import type { ReactNode } from 'react'
import { PageHero } from '@/components/site/page-hero'

export type LegalSection = {
  heading: string
  body: ReactNode
}

export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={intro} />
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <p className="sticker mb-8 -rotate-1">Last updated · {updated}</p>
        <div className="flex flex-col gap-10">
          {sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-3">
              <h2 className="font-display text-2xl leading-tight font-bold tracking-tight">{section.heading}</h2>
              <div className="flex flex-col gap-3 text-base leading-relaxed text-muted-foreground">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </article>
    </>
  )
}
