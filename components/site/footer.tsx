import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { LogoFull } from '@/components/brand/logo'
import { LoopRing } from '@/components/brand/loop-motif'
import { FacebookLogo, InstagramLogo, LinkedinLogo, XLogo } from '@/lib/icons'
import { getCategories } from '@/lib/public'

// নিজের আসল তথ্য দিয়ে বদলাও
const contact = { email: 'support@example.com', phone: '+880 1XXX-XXXXXX', address: 'Dhaka, Bangladesh' }

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/waste-categories', label: 'Waste Categories' },
  { href: '/login', label: 'Login' },
  { href: '/register', label: 'Register' },
]

const socials = [
  { label: 'LoopNest on X', href: 'https://x.com', icon: XLogo },
  { label: 'LoopNest on Instagram', href: 'https://instagram.com', icon: InstagramLogo },
  { label: 'LoopNest on Facebook', href: 'https://facebook.com', icon: FacebookLogo },
  { label: 'LoopNest on LinkedIn', href: 'https://linkedin.com', icon: LinkedinLogo },
]

export async function Footer() {
  const categories = await getCategories()
  return (
    <footer className="relative overflow-hidden bg-forest text-cream">
      <LoopRing className="pointer-events-none absolute -top-16 -right-16 size-72 text-lime/10" strokeWidth={5} />
      <LoopRing className="pointer-events-none absolute -bottom-24 -left-20 size-80 text-cream/5" strokeWidth={5} />
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="flex flex-col gap-5">
            <div className="w-fit rounded-2xl bg-cream p-4 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]">
              <LogoFull width={220} />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-cream/75">
              LoopNest makes waste collection effortless — transparent per-kg pricing, verified operators and a
              recycling receipt for every pickup.
            </p>
            <div className="flex items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex size-9 items-center justify-center rounded-full border border-cream/15 bg-cream/5 text-cream/80 transition-colors hover:border-lime hover:bg-lime hover:text-forest"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-lime uppercase">Quick links</h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/75 transition-colors hover:text-lime">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-lime uppercase">Categories</h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {categories.map((category) => (
                <li key={category._id}>
                  <Link
                    href={`/waste-categories#${category._id}`}
                    className="text-cream/75 transition-colors hover:text-lime"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-lime uppercase">Get in touch</h3>
            <ul className="flex flex-col gap-3 text-sm text-cream/75">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-lime">
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                <a href={`tel:${contact.phone}`} className="transition-colors hover:text-lime">
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                <span>{contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-6 text-xs text-cream/60 sm:flex-row">
          <p>© 2026 LoopNest. Collect. Sort. Reloop.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-lime">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-lime">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}