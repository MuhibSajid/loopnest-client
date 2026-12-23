import { cn } from '@/lib/utils'
import { LogoMark } from '@/components/brand/logo'
import { LoopRing } from '@/components/brand/loop-motif'

export function LoadingScreen({
  label = 'Collecting your dashboard…',
  hint = 'Sorting the latest pickups, payments and recycling receipts.',
  className,
  fullScreen = true,
}: {
  label?: string
  hint?: string
  className?: string
  fullScreen?: boolean
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center gap-6 bg-background px-6 text-center',
        fullScreen ? 'min-h-dvh' : 'min-h-[420px] rounded-3xl border border-border/70',
        className
      )}
    >
      <div className="relative flex size-36 items-center justify-center">
        <LoopRing className="absolute inset-0 size-36 animate-spin-slow text-forest/25" strokeWidth={6} />
        <LoopRing
          className="absolute inset-3 size-30 animate-spin-slower text-lime [animation-direction:reverse]"
          strokeWidth={5}
        />
        <LogoMark size={64} priority className="relative shadow-lg" />
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="font-display text-xl font-semibold text-foreground">{label}</p>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{hint}</p>
      </div>
      <div className="h-1.5 w-48 overflow-hidden rounded-full bg-muted">
        <div className="h-full w-1/2 animate-[loop-marquee_1.4s_ease-in-out_infinite_alternate] rounded-full bg-forest" />
      </div>
    </div>
  )
}
