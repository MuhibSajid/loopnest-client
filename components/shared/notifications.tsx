"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { call } from "@/lib/customer";
import { LoadingScreen } from "@/components/shared/loading-screen";

type Item = { _id: string; title: string; message: string; isRead: boolean; createdAt: string };
const EVENT = "notifications-changed";
const when = (d: string) => new Date(d).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

function useNotifications() {
  const [items, setItems] = useState<Item[]>();
  const [unread, setUnread] = useState(0);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    call<{ data: Item[]; unread: number }>("/api/notifications")
      .then((r) => { setItems(r.data); setUnread(r.unread); setError(""); })
      .catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, 30000);
    window.addEventListener(EVENT, load);
    return () => { clearInterval(timer); window.removeEventListener(EVENT, load); };
  }, [load]);

  // id না দিলে সবগুলো read হবে
  const markRead = (id?: string) =>
    call(`/api/notifications/${id ? `${id}/read` : "read-all"}`, { method: "PATCH" })
      .then(() => window.dispatchEvent(new Event(EVENT)))
      .catch((e) => toast.error(e.message));

  return { items, unread, error, markRead };
}

export function NotificationsMenu({ href }: { href: string }) {
  const { items, unread, error, markRead } = useNotifications();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="relative rounded-full" aria-label={`Notifications, ${unread} unread`} />}>
        <Bell />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-4 rounded-full bg-terracotta px-1 text-[10px] font-bold text-white">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[min(20rem,calc(100vw-2rem))] rounded-xl">
        {!items?.length && <p className="p-3 text-sm text-muted-foreground">{error || (items ? "No notifications yet." : "Loading…")}</p>}
        {items?.slice(0, 5).map((n) => (
          <DropdownMenuItem key={n._id} onClick={() => !n.isRead && markRead(n._id)} className="flex flex-col items-start gap-0.5">
            <span className={n.isRead ? "text-sm" : "text-sm font-bold"}>{n.message}</span>
            <span className="text-xs text-muted-foreground">{when(n.createdAt)}</span>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href={href} />} className="justify-center font-semibold">View all notifications</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function NotificationsList() {
  const { items, unread, error, markRead } = useNotifications();
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">Notifications</h1>
        <Button variant="outline" className="rounded-full" disabled={!unread} onClick={() => markRead()}>Mark all as read</Button>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      {!items && !error && <LoadingScreen fullScreen={false} label="Loading notifications…" hint="Checking your latest updates." />}
      {items?.length === 0 && <p className="text-muted-foreground">Updates about your pickups and payments will appear here.</p>}
      {items?.map((n) => (
        <div key={n._id} className={`flex items-center justify-between gap-3 rounded-2xl border border-border p-4 ${n.isRead ? "bg-card" : "bg-mint/35"}`}>
          <div>
            <p className="font-semibold">{n.title}</p>
            <p className="text-sm">{n.message}</p>
            <p className="text-xs text-muted-foreground">{when(n.createdAt)}</p>
          </div>
          {!n.isRead && <Button variant="outline" size="sm" onClick={() => markRead(n._id)}>Mark read</Button>}
        </div>
      ))}
    </div>
  );
}