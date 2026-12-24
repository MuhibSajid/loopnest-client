import type { ReactNode } from 'react'
import Link from 'next/link'
import { Check, Leaf, Quote } from 'lucide-react'
import { LogoFull } from '@/components/brand/logo'
import { LoopRing } from '@/components/brand/loop-motif'

const perks = [
  'Book a doorstep pickup in under two minutes',
  'Transparent per-kg pricing — pay for actual weight',
  'A recycling receipt for every single pickup',
]

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:px-8 lg:py-16">
        <aside className="relative hidden overflow-hidden rounded-[2.5rem] bg-forest p-10 text-cream lg:flex lg:flex-col lg:justify-between">
          <LoopRing className="pointer-events-none absolute -top-20 -right-20 size-80 text-lime/10" strokeWidth={5} />
          <LoopRing className="pointer-events-none absolute -bottom-28 -left-24 size-96 text-cream/5" strokeWidth={5} />
          <div className="relative flex flex-col gap-6">
            <span className="sticker w-fit -rotate-2 border-lime text-lime shadow-[3px_3px_0_0_color-mix(in_oklab,var(--lime)_45%,transparent)]">
              <Leaf className="size-3.5" aria-hidden="true" />
              Collect. Sort. Reloop.
            </span>
            <h2 className="font-display text-4xl leading-[1.02] font-bold tracking-tight text-balance">
              Your waste has a <span className="text-lime">next life</span>. Let&apos;s get it there.
            </h2>
            <ul className="flex flex-col gap-3">
              {perks.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-sm leading-relaxed text-cream/80">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-forest">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          <figure className="relative mt-10 rounded-3xl border border-cream/10 bg-cream/5 p-6">
            <Quote className="size-6 text-lime" aria-hidden="true" />
            <blockquote className="mt-3 text-sm leading-relaxed text-cream/85">
              I book a pickup on Sunday and everything is gone by Tuesday morning — with a receipt showing exactly
              what was recycled.
            </blockquote>
            <figcaption className="mt-4 text-xs font-semibold tracking-wide text-lime uppercase">
              Maya Thompson · Greenfield
            </figcaption>
          </figure>
        </aside>

        <div className="flex flex-col items-center justify-center">
          <div className="w-full max-w-md rounded-[2.5rem] border border-border/70 bg-card p-6 shadow-[0_30px_70px_-40px_rgba(15,61,46,0.45)] sm:p-8">
            <div className="flex flex-col items-center gap-4 text-center">
              <Link href="/" aria-label="LoopNest home" className="rounded-2xl">
                <LogoFull width={230} priority />
              </Link>
              <div className="flex flex-col gap-1.5">
                <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
                <p className="text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
              </div>
            </div>
            <div className="mt-7">{children}</div>
            <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.87-3c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.29a12 12 0 0 0 0 10.78l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
      />
    </svg>
  )
}
