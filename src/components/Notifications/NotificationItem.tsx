"use client";

import type { NotificationDto } from "@/api/model";
import { timeAgo } from "@/app/util/util";
import { cn } from "@/utils/shadcn";
import { audienceLabel, markdownPreview } from "./notificationUtils";

type NotificationItemProps = {
  notification: NotificationDto;
  /** Highlight as unread. Comes from the feed response, captured before mark-read. */
  unread: boolean;
};

/**
 * Contents of one notification row: title, audience, age and a short preview. Not clickable
 * itself; the bell wraps it in a menu item and the history page in a button.
 */
export function NotificationItem({ notification, unread }: NotificationItemProps) {
  const urgent = notification.priority === "URGENT";

  return (
    <div className="flex w-full items-start gap-2 text-left">
      <span
        aria-hidden
        className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", unread ? "bg-primary" : "bg-transparent")}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className={cn("truncate text-sm", unread ? "font-semibold text-foreground" : "font-medium")}>
            {notification.title}
          </span>
          {urgent && (
            <span className="shrink-0 rounded-full bg-destructive px-1.5 text-[10px] font-semibold uppercase text-destructive-foreground">
              Urgent
            </span>
          )}
        </div>
        <p className="line-clamp-2 text-xs text-muted-foreground">{markdownPreview(notification.body)}</p>
        <p className="mt-1 text-[11px] text-muted-foreground">
          {audienceLabel(notification)} · {timeAgo(new Date(notification.createdAt))} ago
          {unread && <span className="sr-only"> (unread)</span>}
        </p>
      </div>
    </div>
  );
}
