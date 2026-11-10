"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import { TriangleAlertIcon, XIcon } from "lucide-react";
import {
  getGetPublicUrgentNotificationsUrl,
  getGetUrgentNotificationsUrl,
  getPublicUrgentNotifications,
  getUrgentNotifications,
} from "@/api/bytefight";
import type { NotificationDto } from "@/api/model";
import { cn } from "@/utils/shadcn";
import { NotificationDialog } from "./NotificationDialog";

const DISMISSED_STORAGE_KEY = "bytefight:notifications:dismissedUrgent";
const URGENT_REFRESH_MS = 60_000;

function readDismissed(): number[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(DISMISSED_STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((id): id is number => typeof id === "number") : [];
  } catch {
    return [];
  }
}

function saveDismissed(ids: number[]): void {
  try {
    window.localStorage.setItem(DISMISSED_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage write failures (e.g. blocked storage mode).
  }
}

type UrgentBannerProps = {
  /** Signed-in users get urgent notices for their competitions too; visitors get site-wide ones. */
  isAuthenticated: boolean;
  currentUserId?: string;
  className?: string;
};

/**
 * One strip per active urgent notification, newest first. Dismissing hides a strip in this
 * browser only; it does not touch the bell's read state.
 */
export function UrgentBanner({ isAuthenticated, currentUserId, className }: UrgentBannerProps) {
  const { data } = useSWR(
    isAuthenticated ? getGetUrgentNotificationsUrl()+currentUserId : getGetPublicUrgentNotificationsUrl(),
    () => (isAuthenticated ? getUrgentNotifications() : getPublicUrgentNotifications()),
    { refreshInterval: URGENT_REFRESH_MS, revalidateOnFocus: true },
  );
  // null until read from storage, so dismissed banners don't flash in before then.
  const [dismissed, setDismissed] = useState<number[] | null>(null);
  const [selected, setSelected] = useState<NotificationDto | null>(null);

  useEffect(() => {
    setDismissed(readDismissed());
  }, []);

  // Forget dismissals for notifications that are no longer active, so storage doesn't grow.
  useEffect(() => {
    if (!data || dismissed === null) return;
    const activeIds = new Set(data.map((notification) => notification.id));
    const stillActive = dismissed.filter((id) => activeIds.has(id));
    if (stillActive.length !== dismissed.length) {
      setDismissed(stillActive);
      saveDismissed(stillActive);
    }
  }, [data, dismissed]);

  if (!data || dismissed === null) return null;

  const now = Date.now();
  const visible = data.filter(
    (notification) =>
      !dismissed.includes(notification.id) &&
      // Between refreshes, hide ones whose expiry has just passed.
      (!notification.expireAt || new Date(notification.expireAt).getTime() > now),
  );

  function dismiss(id: number) {
    const next = [...(dismissed ?? []), id];
    setDismissed(next);
    saveDismissed(next);
  }

  return (
    <>
      {visible.length > 0 && (
        <div className={cn("flex flex-col gap-1", className)} role="region" aria-label="Urgent announcements">
          {visible.map((notification) => (
            <div
              key={notification.id}
              className="flex items-center gap-3 rounded-lg border border-destructive bg-destructive/15 px-3 py-2 text-sm backdrop-blur-md"
            >
              <TriangleAlertIcon aria-hidden className="h-4 w-4 shrink-0 text-destructive-foreground" />
              <button
                type="button"
                onClick={() => setSelected(notification)}
                className="min-w-0 flex-1 cursor-pointer text-left hover:underline"
              >
                <span className="font-semibold">{notification.title}</span>
                {notification.competitionName && (
                  <span className="ml-2 text-xs text-muted-foreground">{notification.competitionName}</span>
                )}
              </button>
              <button
                type="button"
                onClick={() => dismiss(notification.id)}
                className="shrink-0 cursor-pointer rounded p-1 text-muted-foreground transition hover:text-foreground"
                aria-label={`Dismiss "${notification.title}"`}
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <NotificationDialog notification={selected} onClose={() => setSelected(null)} />
    </>
  );
}
