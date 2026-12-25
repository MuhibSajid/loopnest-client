import { Navbar } from '@/components/site/navbar'
import { Footer } from '@/components/site/footer'
import { Chatbot } from '@/components/shared/chatbot'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <Chatbot />
    </div>
  )
}