import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { paymentStatusMeta, requestStatusMeta } from '@/lib/status'
import type { PaymentStatus, RequestStatus } from '@/lib/data'

export function StatusBadge({
  status,
  className,
  dot = true,
}: {
  status: RequestStatus
  className?: string
  dot?: boolean
}) {
  const meta = requestStatusMeta[status]
  return (
    <span
      className={cn(
        'tone-badge inline-flex h-6 w-fit items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold whitespace-nowrap',
        className
      )}
      style={{ '--tone': meta.tone } as CSSProperties}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
      {meta.label}
    </span>
  )
}

export function PaymentBadge({
  status,
  className,
  dot = true,
}: {
  status: PaymentStatus
  className?: string
  dot?: boolean
}) {
  const meta = paymentStatusMeta[status]
  return (
    <span
      className={cn(
        'tone-badge inline-flex h-6 w-fit items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold whitespace-nowrap',
        className
      )}
      style={{ '--tone': meta.tone } as CSSProperties}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
      {meta.label}
    </span>
  )
}
