import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthShell } from '@/components/auth/auth-shell'
import { RegisterForm } from '@/components/auth/register-form'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'Register',
  description: 'Create a LoopNest account and start booking doorstep recycling pickups in your area.',
}

export default async function LoginPage() {   // register-এ RegisterPage
  if (await auth.api.getSession({ headers: await headers() })) redirect('/dashboard')
  return (
    <AuthShell
      title="Create your account"
      subtitle="Create your account and request your first pickup."
      footer={
        <>
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-forest underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  )
}
