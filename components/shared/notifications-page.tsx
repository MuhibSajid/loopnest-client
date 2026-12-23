'use client'

import { useMemo, useState } from 'react'
import { BellOff, CheckCheck, CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/shared/empty-state'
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

type Filter = 'all' | 'unread' | 'read'

export function NotificationsPage({ items: seedItems }: { items: NotificationItem[] }) {
  const [items, setItems] = useState(seedItems)
  const [filter, setFilter] = useState<Filter>('all')

  const unread = items.filter((n) => !n.read).length
  const visible = useMemo(
    () => items.filter((n) => (filter === 'all' ? true : filter === 'unread' ? !n.read : n.read)),
    [items, filter]
  )

  const markRead = (id: string) => setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })))
    toast.success('All notifications marked as read')
  }

  const tabs: { value: Filter; label: string; count: number }[] = [
    { value: 'all', label: 'All', count: items.length },
    { value: 'unread', label: 'Unread', count: unread },
    { value: 'read', label: 'Read', count: items.length - unread },
  ]

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 rounded-full border border-border/70 bg-card p-1" role="tablist" aria-label="Filter notifications">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={filter === tab.value}
              onClick={() => setFilter(tab.value)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                filter === tab.value ? 'bg-forest text-cream' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              {tab.label}
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums',
                  filter === tab.value ? 'bg-lime text-forest' : 'bg-muted text-muted-foreground'
                )}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
        <Button
          variant="outline"
          className="h-10 rounded-full font-semibold"
          onClick={markAllRead}
          disabled={unread === 0}
        >
          <CheckCheck data-icon="inline-start" />
          Mark all as read
        </Button>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={BellOff}
          title={filter === 'unread' ? 'You’re all caught up' : 'Nothing here yet'}
          description={
            filter === 'unread'
              ? 'No unread notifications. New pickup updates and payment reminders will appear here.'
              : 'Notifications about your pickups, payments and recycling receipts will appear here.'
          }
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {visible.map((item) => {
            const Icon = toneIcon[item.tone]
            return (
              <li
                key={item.id}
                className={cn(
                  'flex items-start gap-4 rounded-3xl border p-4 transition-colors sm:p-5',
                  item.read ? 'border-border/60 bg-card' : 'border-forest/20 bg-mint/35'
                )}
              >
                <span
                  className="flex size-11 shrink-0 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: `color-mix(in oklab, ${toneColor[item.tone]} 16%, transparent)`,
                    color: `color-mix(in oklab, ${toneColor[item.tone]} 72%, var(--foreground))`,
                  }}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className={cn('text-sm sm:text-base', item.read ? 'font-medium' : 'font-semibold')}>
                      {item.title}
                    </p>
                    {!item.read && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-terracotta/15 px-2 py-0.5 text-[11px] font-bold text-terracotta">
                        <span className="size-1.5 rounded-full bg-terracotta" aria-hidden="true" />
                        Unread
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  <p className="text-xs text-muted-foreground/80">{item.at}</p>
                </div>
                {!item.read && (
                  <Button variant="outline" size="sm" className="shrink-0 rounded-full" onClick={() => markRead(item.id)}>
                    Mark read
                  </Button>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
