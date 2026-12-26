import { LogoMark, Wordmark } from '@/components/brand/logo'
import { LoopRing } from '@/components/brand/loop-motif'

export default function Loading() {
  return (
    <main role="status" className="relative grid min-h-dvh place-items-center overflow-hidden bg-background">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative flex flex-col items-center gap-5">
        <div className="relative grid size-32 place-items-center">
          <LoopRing className="absolute inset-0 size-32 animate-spin text-forest/60 animation-duration-[2.4s] motion-reduce:animate-none" strokeWidth={5} />
          <LogoMark size={56} priority />
        </div>
        <Wordmark />
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    </main>
  )
}