'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Check, CreditCard, Landmark, Loader2, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { LogoMark } from '@/components/brand/logo'
import { LoopRing } from '@/components/brand/loop-motif'

const steps = [
  { label: 'Contacting your bank', detail: 'Opening a secure payment session' },
  { label: 'Confirming the amount', detail: 'Matching the final fee for LN-2026-0185' },
  { label: 'Finalising your receipt', detail: 'Preparing your recycling summary' },
]

export function PaymentProcessing({
  amount = '$6.16',
  requestId = 'LN-2026-0185',
  method = 'Visa •••• 4242',
}: {
  amount?: string
  requestId?: string
  method?: string
}) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setActive(1), 1400),
      window.setTimeout(() => setActive(2), 2800),
    ]
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [])

  return (
    <div className="relative mx-auto flex w-full max-w-xl flex-col items-center gap-7 overflow-hidden rounded-[2.5rem] border border-border/70 bg-card px-6 py-12 text-center shadow-[0_30px_70px_-40px_rgba(15,61,46,0.45)] sm:px-10">
      <LoopRing className="pointer-events-none absolute -top-20 -right-16 size-64 text-forest/8" strokeWidth={5} />
      <div className="relative flex size-32 items-center justify-center">
        <LoopRing className="absolute inset-0 size-32 animate-spin-slow text-forest/25" strokeWidth={6} />
        <LoopRing
          className="absolute inset-3 size-26 animate-spin-slower text-lime [animation-direction:reverse]"
          strokeWidth={5}
        />
        <LogoMark size={56} priority className="relative shadow-lg" />
      </div>

      <div className="flex flex-col gap-2">
        <p className="sticker mx-auto -rotate-1">
          <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
          Payment processing
        </p>
        <h1 className="font-display text-3xl leading-tight font-bold tracking-tight">Hang tight — we&apos;re confirming your payment.</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Please don&apos;t close this window. This usually takes just a few seconds.
        </p>
      </div>

      <div className="flex w-full items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background px-4 py-3 text-left">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-forest text-lime">
            <CreditCard className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold">{requestId}</p>
            <p className="text-xs text-muted-foreground">{method}</p>
          </div>
        </div>
        <p className="font-display text-2xl font-bold tabular-nums">{amount}</p>
      </div>

      <ol className="flex w-full flex-col gap-2.5 text-left">
        {steps.map((step, index) => {
          const done = index < active
          const current = index === active
          return (
            <li
              key={step.label}
              className={cn(
                'flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors',
                done && 'border-border/70 bg-mint/40',
                current && 'border-forest/30 bg-accent',
                !done && !current && 'border-border/60 bg-background opacity-60'
              )}
            >
              <span
                className={cn(
                  'flex size-7 shrink-0 items-center justify-center rounded-full',
                  done ? 'bg-forest text-lime' : current ? 'bg-lime text-forest' : 'bg-muted text-muted-foreground'
                )}
              >
                {done ? (
                  <Check className="size-3.5" aria-hidden="true" />
                ) : current ? (
                  <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <span className="text-xs font-bold">{index + 1}</span>
                )}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{step.label}</p>
                <p className="text-xs text-muted-foreground">{step.detail}</p>
              </div>
            </li>
          )
        })}
      </ol>

      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5 text-forest" aria-hidden="true" />
        Secured by LoopNest Pay · 256-bit encryption
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-border/70 pt-5 text-xs">
        <span className="text-muted-foreground">Preview states:</span>
        <Button variant="outline" size="xs" className="rounded-full" render={<Link href="/dashboard/payments/success" />}>
          Success
        </Button>
        <Button variant="outline" size="xs" className="rounded-full" render={<Link href="/dashboard/payments/failed" />}>
          Failed
        </Button>
        <Button variant="outline" size="xs" className="rounded-full" render={<Link href="/dashboard/payments/cancelled" />}>
          Cancelled
        </Button>
        <Button variant="ghost" size="xs" className="rounded-full" render={<Link href="/dashboard/payments" />}>
          <Landmark data-icon="inline-start" />
          Back to payments
        </Button>
      </div>
    </div>
  )
}
