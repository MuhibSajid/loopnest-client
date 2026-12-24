'use client'

import { useState, type FormEvent } from 'react'
import { authClient, signIn, signUp } from '@/lib/auth-client'
import { uploadImage } from '@/lib/upload'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Loader2, UserPlus } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { GoogleIcon } from '@/components/auth/auth-shell'

type Errors = { name?: string; email?: string; password?: string; phone?: string }

export function RegisterForm() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [photo, setPhoto] = useState<File | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const next: Errors = {}
    if (!name.trim()) next.name = 'Full name is required.'
    else if (name.trim().length < 2) next.name = 'Enter your full name.'
    if (!email.trim()) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Enter a valid email address.'
    if (!password) next.password = 'Password is required.'
    else if (password.length < 8) next.password = 'Use at least 8 characters.'
    if (!phone.trim()) next.phone = 'Phone number is required.'
    else if (!/^[+()\d\s-]{7,}$/.test(phone.trim())) next.phone = 'Enter a valid phone number.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    const input = { name: name.trim(), email: email.trim(), password, phone: phone.trim() }
    const { error } = await signUp.email(input)
    if (error) setLoading(false)
    if (error) return toast.error(error.message ?? 'Could not create the account')
    // আপলোডে লগইন লাগে, তাই অ্যাকাউন্ট তৈরির পরে ছবি যায়
    if (photo) {
      try {
        const image = await uploadImage(photo)
        const updated = await authClient.updateUser({ image })
        if (updated.error) throw new Error(updated.error.message)
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Photo upload failed')
      }
    }
    toast.success('Account created')
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <div className="flex flex-col gap-5">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="register-name">Full name</Label>
          <Input
            id="register-name"
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'register-name-error' : undefined}
            className="h-11 rounded-xl bg-background px-3.5"
          />
          {errors.name && (
            <p id="register-name-error" role="alert" className="text-xs font-medium text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="register-email">Email address</Label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'register-email-error' : undefined}
            className="h-11 rounded-xl bg-background px-3.5"
          />
          {errors.email && (
            <p id="register-email-error" role="alert" className="text-xs font-medium text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="register-password">Password</Label>
            <div className="relative">
              <Input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="8+ characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'register-password-error' : undefined}
                className="h-11 rounded-xl bg-background px-3.5 pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {errors.password && (
              <p id="register-password-error" role="alert" className="text-xs font-medium text-destructive">
                {errors.password}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="register-phone">Phone number</Label>
            <Input
              id="register-phone"
              type="tel"
              autoComplete="tel"
              placeholder="01XXXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'register-phone-error' : undefined}
              className="h-11 rounded-xl bg-background px-3.5"
            />
            {errors.phone && (
              <p id="register-phone-error" role="alert" className="text-xs font-medium text-destructive">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="register-photo">Profile photo (optional)</Label>
          <Input
            id="register-photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
            className="h-11 rounded-xl bg-background px-3.5 py-2"
          />
          <p className="text-xs text-muted-foreground">JPG, PNG or WEBP, up to 4 MB.</p>
        </div>

        <Button type="submit" disabled={loading} className="h-11 w-full rounded-full text-sm font-semibold">
          {loading ? <Loader2 className="animate-spin" data-icon="inline-start" /> : <UserPlus data-icon="inline-start" />}
          {loading ? 'Creating account…' : 'Create account'}
        </Button>
      </form>

      <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
        or sign up with
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      <Button
        type="button"
        variant="outline"
        className="h-11 w-full rounded-full border-forest/20 bg-background text-sm font-semibold"
        onClick={() => signIn.social({ provider: 'google', callbackURL: '/dashboard' })}
      >
        <GoogleIcon className="size-4" />
        Continue with Google
      </Button>
    </div>
  )
}
