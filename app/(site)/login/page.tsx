import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthShell } from '@/components/auth/auth-shell'
import { LoginForm } from '@/components/auth/login-form'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'Login',
  description: 'Sign in to your LoopNest account to book pickups, track requests and view recycling receipts.',
}

export default async function LoginPage() {   // register-এ RegisterPage
  if (await auth.api.getSession({ headers: await headers() })) redirect('/dashboard')
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to book a pickup, track your requests and pay your final fee."
      footer={
        <>
          New to LoopNest?{' '}
          <Link href="/register" className="font-semibold text-forest underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  )
}
