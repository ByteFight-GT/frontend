"use client";

import type { NotificationDto } from "@/api/model";
import { formatDateTime } from "@/app/util/util";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../Dialog";
import { MarkdownWrapper } from "../MarkdownWrapper";
import { audienceLabel } from "./notificationUtils";

type NotificationDialogProps = {
  /** The notification to show; null closes the dialog. */
  notification: NotificationDto | null;
  onClose: () => void;
};

/** Full notification with its markdown body rendered. */
export function NotificationDialog({ notification, onClose }: NotificationDialogProps) {
  return (
    <Dialog open={notification !== null} onOpenChange={(open) => !open && onClose()}>
      {notification && (
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {notification.title}
              {notification.priority === "URGENT" && (
                <span className="rounded-full bg-destructive px-2 text-xs font-semibold uppercase text-destructive-foreground">
                  Urgent
                </span>
              )}
            </DialogTitle>
            <DialogDescription>
              {audienceLabel(notification)} · {formatDateTime(notification.createdAt)}
            </DialogDescription>
          </DialogHeader>
          <div className="text-sm">
            <MarkdownWrapper content={notification.body} />
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
