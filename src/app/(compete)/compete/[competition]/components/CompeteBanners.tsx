"use client";

import { useEffect, useState } from "react";
import { TriangleAlertIcon, InfoIcon, XIcon } from "lucide-react";
import type { NotificationDto } from "@/api/model";
import { NotificationDtoPriority } from "@/api/model";
import { cn } from "@/utils/shadcn";
import { NotificationDialog } from "@/components/Notifications/NotificationDialog";

const DISMISSED_STORAGE_KEY = "bytefight:notifications:dismissedCompeteBanners";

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

type CompeteBannersProps = {
  notifications: NotificationDto[];
  className?: string;
};

/**
 * Stacked banners for the current competition. Urgent = destructive color, otherwise complementary.
 * Dismissals are remembered in this browser only.
 */
export function CompeteBanners({ notifications, className }: CompeteBannersProps) {
  // null until read from storage, so dismissed banners don't flash in before then.
  const [dismissed, setDismissed] = useState<number[] | null>(null);
  const [selected, setSelected] = useState<NotificationDto | null>(null);

  useEffect(() => {
    setDismissed(readDismissed());
  }, []);

  if (dismissed === null) return null;

  const visible = notifications.filter((n) => !dismissed.includes(n.id));
  if (visible.length === 0) return null;

  function dismiss(id: number) {
    const next = [...(dismissed ?? []), id];
    setDismissed(next);
    saveDismissed(next);
  }

  return (
    <>
    <div className={cn("flex w-full flex-col", className)} role="region" aria-label="Competition announcements">
      {visible.map((n) => {
        const urgent = n.priority === NotificationDtoPriority.URGENT;
        const Icon = urgent ? TriangleAlertIcon : InfoIcon;
        return (
          <div
            key={n.id}
            className={cn(
              "flex items-center gap-3 px-4 py-2 text-sm backdrop-blur-md",
              urgent
                ? "bg-destructive/40 text-destructive-foreground"
                : "bg-complementary/40 text-foreground",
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
    <NotificationDialog notification={selected} onClose={() => setSelected(null)} />
    </>
  );
}
