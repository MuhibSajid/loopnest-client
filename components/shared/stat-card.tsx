import type { CSSProperties } from 'react'
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const tones = {
  lime: '#9BCB1F',
  forest: '#0F3D2E',
  sky: '#5BA8C7',
  terracotta: '#D9653B',
  amber: '#E0A030',
  teal: '#2A9D8F',
  indigo: '#5B6FD6',
} as const

export type StatTone = keyof typeof tones

export function StatCard({
  label,
  value,
  icon: Icon,
  hint,
  trend,
  tone = 'forest',
  className,
}: {
  label: string
  value: string | number
  icon: LucideIcon
  hint?: string
  trend?: { value: string; up?: boolean }
  tone?: StatTone
  className?: string
}) {
  const color = tones[tone]
  return (
    <div
      className={cn(
        'group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-border/70 bg-card p-5 text-card-foreground shadow-[0_1px_0_0_rgba(15,61,46,0.04)] transition-shadow hover:shadow-[0_16px_36px_-24px_rgba(15,61,46,0.45)]',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-xl"
          style={
            {
              backgroundColor: `color-mix(in oklab, ${color} 16%, transparent)`,
              color: `color-mix(in oklab, ${color} 72%, var(--foreground))`,
            } as CSSProperties
          }
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-display text-3xl leading-none font-bold tracking-tight tabular-nums">
          {value}
        </p>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {trend && (
            <span
              className={cn(
                'inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-semibold',
                trend.up
                  ? 'bg-[color-mix(in_oklab,var(--success)_16%,transparent)] text-[color-mix(in_oklab,var(--success)_75%,var(--foreground))]'
                  : 'bg-[color-mix(in_oklab,var(--terracotta)_16%,transparent)] text-[color-mix(in_oklab,var(--terracotta)_75%,var(--foreground))]'
              )}
            >
              {trend.up ? (
                <ArrowUpRight className="size-3" aria-hidden="true" />
              ) : (
                <ArrowDownRight className="size-3" aria-hidden="true" />
              )}
              {trend.value}
            </span>
          )}
          {hint && <span>{hint}</span>}
        </div>
      </div>
    </div>
  )
}
