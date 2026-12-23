import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { LoopRing } from '@/components/brand/loop-motif'
import { Reveal } from '@/components/shared/reveal'

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  align = 'left',
  className,
}: {
  eyebrow: string
  title: ReactNode
  description?: string
  children?: ReactNode
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <section className={cn('relative overflow-hidden border-b border-border/60', className)}>
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <LoopRing
        className="pointer-events-none absolute -top-24 -right-20 size-72 text-forest/8 sm:size-96"
        strokeWidth={5}
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-[36rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--lime)_24%,transparent),transparent)]"
        aria-hidden="true"
      />
      <div
        className={cn(
          'relative mx-auto flex max-w-7xl flex-col gap-5 px-4 py-14 sm:px-6 lg:px-8 lg:py-20',
          align === 'center' ? 'items-center text-center' : 'items-start'
        )}
      >
        <Reveal>
          <span className="sticker -rotate-1">
            <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.06}>
          <h1
            className={cn(
              'max-w-3xl font-display text-4xl leading-[0.98] font-bold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl',
              align === 'center' && 'mx-auto'
            )}
          >
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.12}>
            <p
              className={cn(
                'max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg',
                align === 'center' && 'mx-auto'
              )}
            >
              {description}
            </p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.18}>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
