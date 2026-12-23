'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/site/navbar'
import { Footer } from '@/components/site/footer'
import { ErrorScreen, RetryButton } from '@/components/site/error-screen'

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <ErrorScreen
          code="500 · Loop interrupted"
          title="Something jammed in the sorting line."
          description="An unexpected error stopped this page from loading. Try again — if it keeps happening, our team is one message away at hello@loopnest.co."
          image="/images/error-500.webp"
          imageAlt="A LoopNest recycling bin character tangled in a looping arrow"
          action={<RetryButton onClick={() => reset()} />}
          secondaryAction={
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-forest/25 bg-card px-6 text-base font-semibold"
              render={<Link href="/" />}
            >
              Back to home
              <ArrowRight data-icon="inline-end" />
            </Button>
          }
        />
      </main>
      <Footer />
    </div>
  )
}
