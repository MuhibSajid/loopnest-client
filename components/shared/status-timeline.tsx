import type { CSSProperties } from 'react'
import { Check, CircleDot, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { requestStatusMeta } from '@/lib/status'
import type { TimelineEntry } from '@/lib/data'

export function StatusTimeline({
  entries,
  className,
}: {
  entries: TimelineEntry[]
  className?: string
}) {
  return (
    <ol className={cn('relative flex flex-col', className)}>
      {entries.map((entry, index) => {
        const meta = requestStatusMeta[entry.status]
        const isLast = index === entries.length - 1
        const isNegative = entry.status === 'REJECTED' || entry.status === 'CANCELLED'
        return (
          <li key={`${entry.status}-${index}`} className="relative flex gap-3 pb-6 last:pb-0">
            {!isLast && (
              <span
                className="absolute top-7 left-[13px] h-[calc(100%-1.75rem)] w-0.5 rounded-full bg-border"
                aria-hidden="true"
              />
            )}
            <span
              className="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border-2"
              style={
                {
                  '--tone': meta.tone,
                  backgroundColor: isLast
                    ? `color-mix(in oklab, ${meta.tone} 22%, var(--card))`
                    : 'var(--card)',
                  borderColor: `color-mix(in oklab, ${meta.tone} 60%, transparent)`,
                  color: `color-mix(in oklab, ${meta.tone} 72%, var(--foreground))`,
                } as CSSProperties
              }
            >
              {isNegative ? (
                <X className="size-3.5" aria-hidden="true" />
              ) : isLast ? (
                <CircleDot className="size-3.5" aria-hidden="true" />
              ) : (
                <Check className="size-3.5" aria-hidden="true" />
              )}
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                <p className="text-sm font-semibold">{meta.label}</p>
                <p className="text-xs text-muted-foreground">{entry.at}</p>
              </div>
              {entry.note && <p className="text-sm leading-relaxed text-muted-foreground">{entry.note}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
