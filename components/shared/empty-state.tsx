import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { LoopRing } from '@/components/brand/loop-motif'

export function EmptyState({
  title,
  description,
  icon: Icon,
  action,
  className,
}: {
  title: string
  description: string
  icon?: LucideIcon
  action?: ReactNode
  className?: string
}) {
  return (
    <Empty className={cn('border border-dashed border-border bg-muted/30 py-12', className)}>
      <EmptyHeader>
        <div className="relative mb-3 flex size-20 items-center justify-center">
          <LoopRing className="absolute inset-0 size-20 text-forest/15" strokeWidth={7} />
          <span className="flex size-11 items-center justify-center rounded-2xl bg-card text-forest shadow-sm ring-1 ring-border">
            {Icon ? <Icon className="size-5" aria-hidden="true" /> : null}
          </span>
        </div>
        <EmptyTitle className="font-display text-lg font-semibold">{title}</EmptyTitle>
        <EmptyDescription className="max-w-sm text-sm leading-relaxed">{description}</EmptyDescription>
      </EmptyHeader>
      {action && <EmptyContent>{action}</EmptyContent>}
    </Empty>
  )
}
