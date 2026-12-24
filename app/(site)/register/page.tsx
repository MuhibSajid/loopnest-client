import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthShell } from '@/components/auth/auth-shell'
import { RegisterForm } from '@/components/auth/register-form'

export const metadata: Metadata = {
  title: 'Register',
  description: 'Create a LoopNest account and start booking doorstep recycling pickups in your area.',
}

export default function RegisterPage() {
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
