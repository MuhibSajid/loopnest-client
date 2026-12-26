'use client'

import { ThemeToggle } from '@/components/shared/theme-toggle'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ChevronDown, LayoutDashboard, LogOut, Menu, UserRound } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { signOut, useSession } from '@/lib/auth-client'
import { Logo } from '@/components/brand/logo'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/waste-categories', label: 'Categories' },
]

export function Navbar() {
  const { data: session } = useSession()
  const signedIn = Boolean(session)
  const router = useRouter()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const logout = async () => {
    await signOut()
    setMobileOpen(false)
    router.push('/')
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo priority />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  active ? 'bg-accent text-accent-foreground' : 'text-foreground/75 hover:bg-muted hover:text-foreground'
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          {signedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" className="h-11 gap-2 rounded-full pl-1.5 pr-3" aria-label="Open profile menu" />}>
                <Avatar className="size-8">
                  {session?.user.image && <AvatarImage src={session.user.image} alt="" />}
                  <AvatarFallback className="bg-lime font-bold text-forest">{session?.user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <span className="max-w-32 truncate text-sm font-semibold">{session?.user.name}</span>
                <ChevronDown className="size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60 rounded-xl p-1.5">
                <div className="px-2 py-1.5">
                  <p className="truncate text-sm font-semibold">{session?.user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{session?.user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem render={<Link href="/dashboard" />} className="py-2">
                  <LayoutDashboard /> Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/profile" />} className="py-2">
                  <UserRound /> Profile
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="py-2">
                  <LogOut /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" className="rounded-full" render={<Link href="/login" />}>
                Login
              </Button>
              <Button className="rounded-full px-5" render={<Link href="/register" />}>
                Register
              </Button>
            </>
          )}
        </div>

        <ThemeToggle className="mr-2 ml-auto lg:hidden" />

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button variant="outline" size="icon" className="rounded-full lg:hidden" aria-label="Open menu" />
            }
          >
            <Menu />
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(20rem,88vw)] gap-0 p-0">
            <SheetHeader className="border-b border-border/70 p-4">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <Logo />
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col gap-1 p-4">
              {links.map((link) => {
                const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'rounded-xl px-4 py-3 text-base font-medium transition-colors',
                      active ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
                    )}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>
            <div className="mt-auto flex flex-col gap-2 border-t border-border/70 p-4">
              {signedIn ? (
                <>
                  <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="rounded-xl px-4 py-2 font-semibold">
                    Dashboard
                  </Link>
                  <Link href="/profile" onClick={() => setMobileOpen(false)} className="rounded-xl px-4 py-2 font-semibold">
                    Profile
                  </Link>
                  <Button variant="outline" className="w-full rounded-xl" onClick={logout}>
                    <LogOut data-icon="inline-start" />
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button className="w-full rounded-xl" render={<Link href="/register" />}>
                    Register
                  </Button>
                  <Button variant="outline" className="w-full rounded-xl" render={<Link href="/login" />}>
                    Login
                  </Button>
                </>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}