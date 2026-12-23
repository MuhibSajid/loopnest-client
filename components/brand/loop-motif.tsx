import { cn } from '@/lib/utils'

export function LoopRing({
  className,
  strokeWidth = 10,
}: {
  className?: string
  strokeWidth?: number
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={cn('text-forest', className)}
    >
      <path
        d="M140 31 A80 80 0 0 1 104 180"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path d="M104 168 L82 180 L104 192 Z" fill="currentColor" />
      <path
        d="M60 169 A80 80 0 0 1 96 20"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path d="M96 32 L118 20 L96 8 Z" fill="currentColor" />
    </svg>
  )
}

export function LoopDivider({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-center gap-3', className)} aria-hidden="true">
      <span className="h-px w-16 bg-forest/20 sm:w-28" />
      <svg viewBox="0 0 64 24" fill="none" className="h-5 w-16 text-forest">
        <path
          d="M2 12 C 12 2, 20 2, 28 12 S 44 22, 52 12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 5"
        />
        <path
          d="M52 12 l-6 -4 M52 12 l-6 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="12" r="3.5" className="fill-lime" />
      </svg>
      <span className="h-px w-16 bg-forest/20 sm:w-28" />
    </div>
  )
}

export function LoopStepsLine({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 120"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn('text-forest/35', className)}
    >
      <path
        d="M 100 60 C 170 0, 230 0, 300 60 S 440 120, 500 60 S 640 0, 700 60 S 830 120, 900 60"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="2 10"
        className="animate-dash"
      />
      <path d="M 900 60 l -14 -8 M 900 60 l -14 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export function Blob({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M318 92c34 44 52 104 34 156-18 53-72 98-130 108-58 11-120-13-156-56C30 257 24 194 44 140 64 86 110 42 166 30c56-12 118 18 152 62Z" />
    </svg>
  )
}

export function LeafSprout({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path d="M24 42V22" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M24 24C24 14 16 8 6 8c0 10 8 16 18 16Z"
        fill="currentColor"
        className="text-lime"
      />
      <path
        d="M24 20c0-8 7-13 16-13 0 8-7 13-16 13Z"
        fill="currentColor"
        className="text-forest"
      />
    </svg>
  )
}
