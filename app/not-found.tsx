import Link from 'next/link'
import { ArrowRight, Compass } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/site/navbar'
import { Footer } from '@/components/site/footer'
import { Chatbot } from '@/components/shared/chatbot'
import { ErrorScreen } from '@/components/site/error-screen'

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <ErrorScreen
          code="404 · Lost in the loop"
          title="This page has already been recycled."
          description="The link may be broken or the page may have moved. Let’s get you back to something useful — your dashboard, our services or the waste categories."
          image="/images/error-404.webp"
          imageAlt="A friendly LoopNest recycling bin character shrugging beside a looping arrow"
          secondaryAction={
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-forest/25 bg-card px-6 text-base font-semibold"
              render={<Link href="/services" />}
            >
              <Compass data-icon="inline-start" />
              Explore services
            </Button>
          }
        />
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}
