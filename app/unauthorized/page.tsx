import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ErrorScreen } from '@/components/site/error-screen'

export default function Page() {
  return (
    <main className="min-h-dvh bg-background">
      <ErrorScreen
        code="401"
        title="Please sign in to continue"
        description="You need to log in to open this page."
        image="/images/error-404.webp"
        imageAlt="LoopNest recycling bin character"
        action={
          <Button size="lg" nativeButton={false} className="h-12 rounded-full px-6" render={<Link href="/login" />}>
            Log in
          </Button>
        }
      />
    </main>
  )
}