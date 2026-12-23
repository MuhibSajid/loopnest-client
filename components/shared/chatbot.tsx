'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, RotateCcw, Send, Sparkles, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { LogoMark } from '@/components/brand/logo'

type ChatMessage = {
  id: number
  role: 'user' | 'assistant'
  text: string
  error?: boolean
}

const suggestions = [
  'How do I sort glass?',
  'What areas do you serve?',
  'How is pricing calculated?',
  'Can you take e-waste?',
]

const greeting: ChatMessage = {
  id: 0,
  role: 'assistant',
  text: 'Hi! I’m the LoopNest Assistant. Ask me about sorting rules, pricing, pickup areas or payments.',
}

function getReply(input: string): { text: string; error?: boolean } {
  const text = input.toLowerCase()
  if (text.includes('error') || text.includes('fail')) {
    return { text: 'Something went wrong while fetching that answer.', error: true }
  }
  if (text.includes('glass')) {
    return {
      text: 'Rinse bottles and jars, remove metal lids (they go in Metal), and keep mirrors, ceramics and Pyrex out — those aren’t accepted. Glass is $0.25 per kg.',
    }
  }
  if (text.includes('price') || text.includes('pricing') || text.includes('cost') || text.includes('fee')) {
    return {
      text: 'Pricing is per kg: Plastic $0.45, Paper $0.30, Glass $0.25, Metal $0.60, Organic $0.15 and E-Waste $1.20. A flat $2.50 service fee is added to each pickup, and the final fee uses the actual collected weight.',
    }
  }
  if (text.includes('area') || text.includes('serve') || text.includes('where')) {
    return {
      text: 'We currently collect in Greenfield, Riverside, Old Town, Harbor District and Maple Heights. Northgate is onboarding soon.',
    }
  }
  if (text.includes('e-waste') || text.includes('electronic') || text.includes('phone') || text.includes('laptop')) {
    return {
      text: 'Yes — phones, chargers, cables, keyboards, headphones and small appliances go in E-Waste at $1.20 per kg. Please keep swollen batteries out and bag cables separately.',
    }
  }
  if (text.includes('pickup') || text.includes('book') || text.includes('request')) {
    return {
      text: 'Open Request Pickup in your dashboard, choose your categories, add an estimated weight and photo, then pick a date and time slot. You’ll get a request number to track every step.',
    }
  }
  if (text.includes('pay') || text.includes('card') || text.includes('refund')) {
    return {
      text: 'Once the operator records the actual weight, your final fee appears under Payments. You can pay by card, mobile money or bank transfer.',
    }
  }
  return {
    text: 'I can help with sorting rules, per-kg pricing, pickup areas, payments and how the collection flow works. What would you like to know?',
  }
}

export function Chatbot({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([greeting])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(1)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, typing, open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [])

  const respond = (userText: string) => {
    setTyping(true)
    timerRef.current = setTimeout(() => {
      const reply = getReply(userText)
      setMessages((prev) => [
        ...prev,
        { id: nextId.current++, role: 'assistant', text: reply.text, error: reply.error },
      ])
      setTyping(false)
    }, 950)
  }

  const send = (raw: string) => {
    const text = raw.trim()
    if (!text || typing) return
    setMessages((prev) => [...prev, { id: nextId.current++, role: 'user', text }])
    setInput('')
    respond(text)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    send(input)
  }

  const retryLast = () => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user')
    if (!lastUser) return
    setMessages((prev) => prev.filter((m) => !m.error))
    respond(lastUser.text)
  }

  return (
    <div className={cn('fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6', className)}>
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            role="dialog"
            aria-label="LoopNest Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 bottom-[4.5rem] flex h-[min(34rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground shadow-[0_30px_70px_-24px_rgba(15,61,46,0.55)]"
          >
            <div className="flex items-center gap-3 bg-forest px-4 py-3.5 text-cream">
              <div className="relative">
                <LogoMark size={38} />
                <span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 border-forest bg-lime" aria-hidden="true" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="font-display text-base leading-tight font-semibold">LoopNest Assistant</p>
                <p className="text-xs text-cream/70">Online · usually replies instantly</p>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Close assistant"
                onClick={() => setOpen(false)}
                className="text-cream hover:bg-cream/10 hover:text-cream"
              >
                <X />
              </Button>
            </div>

            <div ref={scrollRef} className="flex flex-1 flex-col gap-3 overflow-y-auto bg-background/60 p-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex max-w-[85%] flex-col gap-1',
                    message.role === 'user' ? 'self-end items-end' : 'self-start items-start'
                  )}
                >
                  <div
                    className={cn(
                      'rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                      message.role === 'user'
                        ? 'rounded-br-md bg-forest text-cream'
                        : message.error
                          ? 'rounded-bl-md border border-destructive/30 bg-destructive/10 text-foreground'
                          : 'rounded-bl-md border border-border/70 bg-card text-card-foreground'
                    )}
                  >
                    {message.text}
                  </div>
                  {message.error && (
                    <Button variant="outline" size="xs" onClick={retryLast} className="mt-0.5">
                      <RotateCcw data-icon="inline-start" />
                      Retry
                    </Button>
                  )}
                </div>
              ))}
              {typing && (
                <div className="flex items-center gap-1.5 self-start rounded-2xl rounded-bl-md border border-border/70 bg-card px-4 py-3">
                  <span className="sr-only">Assistant is typing</span>
                  <span className="typing-dot size-1.5 rounded-full bg-forest" />
                  <span className="typing-dot size-1.5 rounded-full bg-forest" />
                  <span className="typing-dot size-1.5 rounded-full bg-forest" />
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2.5 border-t border-border/70 bg-card p-3">
              <div className="flex flex-wrap gap-1.5">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => send(suggestion)}
                    disabled={typing}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-forest/40 hover:bg-accent disabled:opacity-50"
                  >
                    <Sparkles className="size-3 text-forest" aria-hidden="true" />
                    {suggestion}
                  </button>
                ))}
              </div>
              <form onSubmit={onSubmit} className="flex items-center gap-2">
                <label htmlFor="loopnest-chat-input" className="sr-only">
                  Message LoopNest Assistant
                </label>
                <input
                  id="loopnest-chat-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      if (e.nativeEvent.isComposing || e.keyCode === 229) return
                      e.preventDefault()
                      send(input)
                    }
                  }}
                  placeholder="Ask about sorting, pricing, pickups…"
                  className="h-10 flex-1 rounded-xl border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
                />
                <Button type="submit" size="icon" aria-label="Send message" disabled={!input.trim() || typing} className="size-10 rounded-xl">
                  <Send />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close LoopNest Assistant' : 'Open LoopNest Assistant'}
        aria-expanded={open}
        className="relative flex size-14 items-center justify-center rounded-full bg-forest text-lime shadow-[0_18px_36px_-12px_rgba(15,61,46,0.7)] transition-transform hover:scale-105 active:scale-95"
      >
        {!open && <span className="absolute inset-0 animate-ping-soft rounded-full bg-lime/60" aria-hidden="true" />}
        {open ? <X className="relative size-6" aria-hidden="true" /> : <MessageCircle className="relative size-6" aria-hidden="true" />}
        {!open && (
          <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-lime text-[10px] font-bold text-forest ring-2 ring-background">
            AI
          </span>
        )}
      </button>
    </div>
  )
}
