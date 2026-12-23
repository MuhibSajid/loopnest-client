'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Bell, CheckCheck, CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { NotificationItem } from '@/lib/data'

const toneIcon = {
  success: CircleCheck,
  info: Info,
  warning: TriangleAlert,
  error: CircleAlert,
} as const

const toneColor = {
  success: 'var(--success)',
  info: 'var(--info)',
  warning: 'var(--warning)',
  error: 'var(--terracotta)',
} as const

export function NotificationsMenu({
  items: initialItems,
  href,
  className,
}: {
  items: NotificationItem[]
  href: string
  className?: string
}) {
  const [items, setItems] = useState(initialItems)
  const unread = items.filter((n) => !n.read).length

  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })))
  const markRead = (id: string) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
            className={cn('relative rounded-full', className)}
          />
        }
      >
        <Bell />
        {unread > 0 && (
          <span className="absolute top-0.5 right-0.5 flex size-4 items-center justify-center rounded-full bg-terracotta text-[10px] font-bold text-white ring-2 ring-background">
            {unread}
          </span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[min(22rem,calc(100vw-2rem))] rounded-2xl p-0">
        <div className="flex items-center justify-between gap-2 px-3 py-2.5">
          <DropdownMenuLabel className="p-0 text-sm font-semibold text-foreground">
            Notifications
          </DropdownMenuLabel>
          <Button
            variant="ghost"
            size="xs"
            onClick={markAllRead}
            disabled={unread === 0}
            className="text-xs"
          >
            <CheckCheck data-icon="inline-start" />
            Mark all read
          </Button>
        </div>
        <DropdownMenuSeparator className="my-0" />
        <div className="max-h-80 overflow-y-auto p-1">
          <DropdownMenuGroup>
            {items.slice(0, 5).map((item) => {
              const Icon = toneIcon[item.tone]
              return (
                <DropdownMenuItem
                  key={item.id}
                  onClick={() => markRead(item.id)}
                  className="flex items-start gap-2.5 rounded-xl px-2 py-2.5"
                >
                  <span
                    className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: `color-mix(in oklab, ${toneColor[item.tone]} 16%, transparent)`,
                      color: `color-mix(in oklab, ${toneColor[item.tone]} 72%, var(--foreground))`,
                    }}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="flex items-center gap-2">
                      <span className={cn('truncate text-sm', item.read ? 'font-medium' : 'font-semibold')}>
                        {item.title}
                      </span>
                      {!item.read && <span className="size-1.5 shrink-0 rounded-full bg-terracotta" aria-label="Unread" />}
                    </span>
                    <span className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {item.body}
                    </span>
                    <span className="text-[11px] text-muted-foreground/80">{item.at}</span>
                  </span>
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuGroup>
        </div>
        <DropdownMenuSeparator className="my-0" />
        <div className="p-1.5">
          <Button
            variant="ghost"
            className="w-full justify-center rounded-xl text-sm font-semibold"
            render={<Link href={href} />}
          >
            View all notifications
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
