'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, LogOut, Menu, UserRound } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Logo } from '@/components/brand/logo'
import { NotificationsMenu } from '@/components/shared/notifications-menu'
import { notifications } from '@/lib/data'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/waste-categories', label: 'Categories' },
]

export function Navbar({ signedIn = false }: { signedIn?: boolean }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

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
          {signedIn ? (
            <>
              <Button variant="outline" className="rounded-full" render={<Link href="/dashboard" />}>
                <LayoutDashboard data-icon="inline-start" />
                Dashboard
              </Button>
              <NotificationsMenu items={notifications} href="/dashboard/notifications" />
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<Button variant="ghost" size="icon" className="rounded-full" aria-label="Open account menu" />}
                >
                  <Avatar className="size-8">
                    <AvatarFallback className="bg-forest text-xs font-semibold text-lime">AJ</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52 rounded-xl">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-foreground">Amara Johnson</span>
                      <span className="text-xs font-normal">amara.johnson@example.com</span>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem render={<Link href="/dashboard/profile" />}>
                      <UserRound />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem variant="destructive" render={<Link href="/" />}>
                      <LogOut />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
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
                  <Button className="w-full rounded-xl" render={<Link href="/dashboard" />}>
                    <LayoutDashboard data-icon="inline-start" />
                    Dashboard
                  </Button>
                  <Button variant="outline" className="w-full rounded-xl" render={<Link href="/dashboard/profile" />}>
                    Profile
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
