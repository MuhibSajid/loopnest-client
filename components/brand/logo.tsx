import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function LogoMark({
  size = 40,
  className,
  priority = false,
}: {
  size?: number
  className?: string
  priority?: boolean
}) {
  return (
    <Image
      src="/images/loopnest-icon-512.png"
      alt="LoopNest app icon"
      width={size}
      height={size}
      priority={priority}
      className={cn('shrink-0 rounded-[22%]', className)}
    />
  )
}

export function Wordmark({
  className,
  tone = 'default',
}: {
  className?: string
  tone?: 'default' | 'light'
}) {
  return (
    <span
      className={cn(
        'font-display text-[1.35rem] leading-none font-bold tracking-tight',
        className
      )}
    >
      <span className={tone === 'light' ? 'text-cream' : 'text-forest'}>Loop</span>
      <span className="text-lime [text-shadow:0_1px_0_rgba(15,61,46,0.22)]">Nest</span>
    </span>
  )
}

export function Logo({
  href = '/',
  className,
  markSize = 40,
  tone = 'default',
  priority = false,
}: {
  href?: string
  className?: string
  markSize?: number
  tone?: 'default' | 'light'
  priority?: boolean
}) {
  return (
    <Link
      href={href}
      aria-label="LoopNest home"
      className={cn('inline-flex items-center gap-2.5 rounded-xl', className)}
    >
      <LogoMark size={markSize} priority={priority} />
      <Wordmark tone={tone} />
    </Link>
  )
}

export function LogoFull({
  width = 240,
  className,
  priority = false,
}: {
  width?: number
  className?: string
  priority?: boolean
}) {
  return (
    <Image
      src="/images/loopnest-logo-full.png"
      alt="LoopNest — Collect. Sort. Reloop."
      width={width}
      height={Math.round((width * 433) / 1200)}
      priority={priority}
      className={cn('h-auto w-auto', className)}
    />
  )
}
