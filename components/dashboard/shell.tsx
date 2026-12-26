"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, ClipboardList, LayoutDashboard, LogOut, MapPin, Menu, PackagePlus, Recycle, Shapes, UserRound, Users, Wallet } from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { LogoMark, Wordmark } from "@/components/brand/logo";
import { Chatbot } from "@/components/shared/chatbot";
import { NotificationsMenu } from "@/components/shared/notifications";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { signOut } from "@/lib/auth-client";

export type Role = "customer" | "operator" | "admin";

// নতুন পেজ বানানোর পর এখানে লিংক যোগ হবে
const nav = {
  customer: [
    ["/dashboard", "Overview", LayoutDashboard],
    ["/dashboard/request-pickup", "Request pickup", PackagePlus],
    ["/dashboard/requests", "My requests", ClipboardList],
    ["/dashboard/payments", "Payments", Wallet],
    ["/dashboard/notifications", "Notifications", Bell],
    ["/dashboard/profile", "Profile", UserRound],
  ],
  operator: [
    ["/operator/dashboard", "Overview", LayoutDashboard],
    ["/operator/requests", "Assigned requests", ClipboardList],
    ["/operator/recycling", "Recycling", Recycle],
    ["/operator/notifications", "Notifications", Bell],
    ["/profile", "Profile", UserRound],
  ],
  admin: [
    ["/admin/dashboard", "Overview", LayoutDashboard],
    ["/admin/requests", "Requests", ClipboardList],
    ["/admin/operators", "Operators", Users],
    ["/admin/categories", "Categories", Shapes],
    ["/admin/areas", "Areas", MapPin],
    ["/admin/recycling-centers", "Recycling centers", Recycle],
    ["/admin/notifications", "Notifications", Bell],
    ["/profile", "Profile", UserRound],
  ],
} as const;

export function DashboardShell({ role, name, children }: { role: Role; name: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const base = role === "customer" ? "/dashboard" : `/${role}`;

  const logout = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  const sidebar = (
    <div className="flex h-full flex-col gap-4 bg-sidebar p-3 text-sidebar-foreground">
      <Link href="/" className="flex items-center gap-2.5 px-2 py-1">
        <LogoMark size={40} />
        <Wordmark tone="light" />
      </Link>
      <nav aria-label="Dashboard" className="flex flex-1 flex-col gap-1">
        {nav[role].map(([href, label, Icon]) => {
          const active = pathname === href || (href !== base && pathname.startsWith(`${href}/`));
          return (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium ${active ? "bg-lime text-forest" : "hover:bg-sidebar-accent"}`}>
              <Icon className="size-5" aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-sidebar-border pt-3">
        <p className="truncate px-3 text-sm font-semibold">{name}</p>
        <p className="px-3 pb-2 text-xs capitalize opacity-70">{role}</p>
        <button type="button" onClick={logout} className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm hover:bg-sidebar-accent">
          <LogOut className="size-5" aria-hidden="true" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 overflow-y-auto lg:block">{sidebar}</aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background px-4">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="outline" size="icon" className="rounded-full lg:hidden" aria-label="Open dashboard menu" />}>
              <Menu />
            </SheetTrigger>
            <SheetContent side="left" className="w-[min(18rem,86vw)] gap-0 bg-sidebar p-0">
              <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>
              {sidebar}
            </SheetContent>
          </Sheet>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <NotificationsMenu href={`${base}/notifications`} />
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl px-4 py-8">{children}</main>
        {role === "customer" && <Chatbot />}
      </div>
    </div>
  );
}