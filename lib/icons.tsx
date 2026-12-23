import {
  Apple,
  Cpu,
  GlassWater,
  Hammer,
  Newspaper,
  Recycle,
  type LucideIcon,
} from 'lucide-react'
import type { Category } from '@/lib/data'

const categoryIcons: Record<Category['icon'], LucideIcon> = {
  plastic: Recycle,
  paper: Newspaper,
  glass: GlassWater,
  metal: Hammer,
  organic: Apple,
  ewaste: Cpu,
}

export function CategoryIcon({
  icon,
  className,
}: {
  icon: Category['icon']
  className?: string
}) {
  const Icon = categoryIcons[icon] ?? Recycle
  return <Icon className={className} aria-hidden="true" />
}

export function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export function InstagramLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function FacebookLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.87.24-1.46 1.5-1.46h1.6V4.45c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.41-3.9 4v2.17H7.7v3h2.66V21h3.14z" />
    </svg>
  )
}

export function LinkedinLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6.94 8.5H3.9V20h3.04V8.5zM5.42 3.5a1.77 1.77 0 1 0 0 3.54 1.77 1.77 0 0 0 0-3.54zM20.1 13.3c0-3.02-1.61-4.42-3.76-4.42-1.73 0-2.5.95-2.94 1.62V8.5H10.4V20h3.04v-6.1c0-1.6.3-3.15 2.29-3.15 1.96 0 1.98 1.83 1.98 3.25V20h3.04l-.65-6.7z" />
    </svg>
  )
}
