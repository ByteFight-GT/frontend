"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { BellIcon } from "lucide-react";
import { getNotificationFeed } from "@/api/bytefight";
import type { NotificationDto } from "@/api/model";
import { cn } from "@/utils/shadcn";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../DropdownMenu";
import { NotificationDialog } from "./NotificationDialog";
import { NotificationItem } from "./NotificationItem";
import { useMarkNotificationsRead, useUnreadNotificationCount } from "./useNotifications";

const FEED_SIZE = 8;

type NotificationBellProps = {
  /** Signed-in user's uuid, used to keep cached notification data per account. */
  userId: string | undefined;
  /** Styles for the bell button, e.g. a plainer look next to the mobile menu icon. */
  triggerClassName?: string;
};

/**
 * Navbar bell for signed-in users. The badge polls the unread count; opening the dropdown loads
 * the newest notifications and then marks everything read, so the rows that were unread stay
 * highlighted for this viewing.
 */
export function NotificationBell({ userId, triggerClassName }: NotificationBellProps) {
  const unreadCount = useUnreadNotificationCount(userId);
  const markAllRead = useMarkNotificationsRead(userId);
  const [items, setItems] = useState<NotificationDto[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<NotificationDto | null>(null);
  // Ignores a slow response from an earlier open if the menu was reopened since.
  const latestRequest = useRef(0);

  async function handleOpenChange(open: boolean) {
    if (!open) return;
    const request = ++latestRequest.current;
    setItems(null);
    setFailed(false);
    try {
      const page = await getNotificationFeed({ page: 0, size: FEED_SIZE });
      if (request !== latestRequest.current) return;
      const content = page.content ?? [];
      setItems(content);
      if (unreadCount > 0 || content.some((notification) => notification.unread)) {
        await markAllRead();
      }
    } catch {
      if (request === latestRequest.current) setFailed(true);
    }
  }

  const badge = unreadCount > 99 ? "99+" : String(unreadCount);

  return (
    <>
      <DropdownMenu onOpenChange={handleOpenChange}>
        <DropdownMenuTrigger asChild>
          <button
            className={cn(
              "relative text-foreground cursor-pointer bg-zinc-800 hover:bg-zinc-700 transition rounded-md w-10 h-10 p-2 flex items-center justify-center",
              triggerClassName,
            )}
          >
            <BellIcon className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[1.125rem] h-[1.125rem] px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold leading-[1.125rem] text-center">
                {badge}
              </span>
            )}
            <span className="sr-only">
              {unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications"}
            </span>
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="lg:w-96 p-1">
          <DropdownMenuLabel className="text-sm">Notifications</DropdownMenuLabel>
          <DropdownMenuSeparator />

          <div className="max-h-[60vh] overflow-y-auto">
            {failed ? (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                Couldn&apos;t load notifications. Try again in a moment.
              </p>
            ) : items === null ? (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">Loading…</p>
            ) : items.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">You&apos;re all caught up.</p>
            ) : (
              items.map((notification) => (
                <DropdownMenuItem
                  key={notification.id}
                  onSelect={() => setSelected(notification)}
                  className={cn("cursor-pointer px-3 py-2", notification.unread && "bg-secondary/60")}
                >
                  <NotificationItem notification={notification} unread={notification.unread} />
                </DropdownMenuItem>
              ))
            )}
          </div>

          <DropdownMenuSeparator />
          <DropdownMenuItem asChild className="cursor-pointer justify-center text-sm text-primary">
            <Link href="/notifications">View all notifications</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <NotificationDialog notification={selected} onClose={() => setSelected(null)} />
    </>
  );
}
