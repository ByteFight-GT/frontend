"use client";

import { useEffect, useState } from "react";
import { InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react";
import type { NotificationDto } from "@/api/model";
import { NotificationDtoPriority } from "@/api/model";
import { cn } from "@/utils/shadcn";
import { NotificationDialog } from "./NotificationDialog";
import { DISMISSED_STORAGE_KEY } from "./notificationUtils";


function readDismissedIds(): number[] {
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

type NotificationBannersProps = {
  notifications: NotificationDto[];
  ariaLabel: string;
  className?: string;
};

export function NotificationBanners({ notifications, ariaLabel, className }: NotificationBannersProps) {
  const [dismissedIds, setDismissedIds] = useState<number[] | null>(null);
  const [selected, setSelected] = useState<NotificationDto | null>(null);

  useEffect(() => {
    setDismissedIds(readDismissedIds());
  }, []);

  if (dismissedIds === null) return null;

  const visible = notifications.filter((n) => !dismissedIds.includes(n.id));

  function dismiss(id: number) {
    const next = [...(dismissedIds ?? []), id];
    setDismissedIds(next);
    saveDismissed(next);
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
