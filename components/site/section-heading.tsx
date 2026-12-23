import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className,
}: {
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  action?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start',
        action && 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn('flex max-w-2xl flex-col gap-3', align === 'center' && 'items-center')}>
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-forest uppercase">
          <span className="h-px w-6 bg-forest/40" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2 className="font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance text-foreground sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
        {description && (
          <p className="text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
