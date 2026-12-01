"use client";

import { useEffect, useState } from "react";
import { InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react";
import type { NotificationDto } from "@/api/model";
import { NotificationDtoPriority } from "@/api/model";
import { cn } from "@/utils/shadcn";
import { NotificationDialog } from "./NotificationDialog";

function readDismissed(storageKey: string): number[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((id): id is number => typeof id === "number") : [];
  } catch {
    return [];
  }
}

function saveDismissed(storageKey: string, ids: number[]): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(ids));
  } catch {
    // Ignore storage write failures (e.g. blocked storage mode).
  }
}

type NotificationBannersProps = {
  notifications: NotificationDto[];
  /** localStorage key for this banner set's dismissals. Use a distinct key per placement. */
  storageKey: string;
  ariaLabel: string;
  className?: string;
};

/**
 * Full-width stacked banners (flat, edge to edge). Urgent = destructive color, otherwise
 * complementary. Clicking opens the full notification; dismissals are remembered in this
 * browser only and don't affect the bell's read state.
 */
export function NotificationBanners({ notifications, storageKey, ariaLabel, className }: NotificationBannersProps) {
  // null until read from storage, so dismissed banners don't flash in before then.
  const [dismissed, setDismissed] = useState<number[] | null>(null);
  const [selected, setSelected] = useState<NotificationDto | null>(null);

  useEffect(() => {
    setDismissed(readDismissed(storageKey));
  }, [storageKey]);

  // Forget dismissals for notifications that are no longer present, so storage doesn't grow.
  useEffect(() => {
    if (dismissed === null) return;
    const activeIds = new Set(notifications.map((n) => n.id));
    const stillActive = dismissed.filter((id) => activeIds.has(id));
    if (stillActive.length !== dismissed.length) {
      setDismissed(stillActive);
      saveDismissed(storageKey, stillActive);
    }
  }, [notifications, dismissed, storageKey]);

  if (dismissed === null) return null;

  const visible = notifications.filter((n) => !dismissed.includes(n.id));

  function dismiss(id: number) {
    const next = [...(dismissed ?? []), id];
    setDismissed(next);
    saveDismissed(storageKey, next);
  }

  return (
    <>
      {visible.length > 0 && (
        <div className={cn("flex w-full flex-col", className)} role="region" aria-label={ariaLabel}>
          {visible.map((n) => {
            const urgent = n.priority === NotificationDtoPriority.URGENT;
            const Icon = urgent ? TriangleAlertIcon : InfoIcon;
            return (
              <div
                key={n.id}
                className={cn(
                  "flex items-center gap-3 px-4 py-2 text-sm backdrop-blur-md",
                  urgent ? "bg-destructive/40 text-destructive-foreground" : "bg-complementary/40 text-foreground",
                )}
              >
                <Icon aria-hidden className="h-4 w-4 shrink-0" />
                <button
                  type="button"
                  onClick={() => setSelected(n)}
                  className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left hover:brightness-125 transition-all duration-100"
                >
                  <span className="font-semibold">{n.title}</span>
                  {n.body && <span className="min-w-0 flex-1 truncate text-secondary-foreground">{n.body}</span>}
                </button>
                <button
                  type="button"
                  onClick={() => dismiss(n.id)}
                  className="shrink-0 cursor-pointer rounded p-1 opacity-70 transition hover:opacity-100"
                  aria-label={`Dismiss "${n.title}"`}
                >
                  <XIcon className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
      <NotificationDialog notification={selected} onClose={() => setSelected(null)} />
    </>
  );
}
