import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LoopRing } from '@/components/brand/loop-motif'

export function ErrorScreen({
  code,
  title,
  description,
  image,
  imageAlt,
  action,
  secondaryAction,
}: {
  code: string
  title: string
  description: string
  image: string
  imageAlt: string
  action?: ReactNode
  secondaryAction?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <LoopRing className="pointer-events-none absolute -top-20 -left-16 size-72 text-forest/8" strokeWidth={5} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24">
        <div className="flex flex-col items-start gap-5">
          <span className="sticker -rotate-2 text-base">{code}</span>
          <h1 className="font-display text-4xl leading-[1.02] font-bold tracking-tight text-balance text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {description}
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            {action ?? (
              <Button size="lg" className="h-12 rounded-full px-6 text-base font-semibold" render={<Link href="/" />}>
                <ArrowLeft data-icon="inline-start" />
                Back to home
              </Button>
            )}
            {secondaryAction}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-6 rounded-[3rem] bg-lime/40 blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2.5rem] border-[6px] border-card bg-card shadow-[0_40px_80px_-36px_rgba(15,61,46,0.5)]">
            <Image
              src={image}
              alt={imageAlt}
              width={900}
              height={900}
              priority
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export function RetryButton({ onClick }: { onClick: () => void }) {
  return (
    <Button size="lg" variant="outline" className="h-12 rounded-full px-6 text-base font-semibold" onClick={onClick}>
      <RotateCcw data-icon="inline-start" />
      Try again
    </Button>
  )
}
