"use client";

import useSWR from "swr";
import {
  getGetPublicUrgentNotificationsUrl,
  getGetUrgentNotificationsUrl,
  getPublicUrgentNotifications,
  getUrgentNotifications,
} from "@/api/bytefight";
import { NotificationBanners } from "./NotificationBanners";

const DISMISSED_STORAGE_KEY = "bytefight:notifications:dismissedUrgent";
const URGENT_REFRESH_MS = 60_000;

type UrgentBannerProps = {
  /** Signed-in users get urgent notices for their competitions too; visitors get site-wide ones. */
  isAuthenticated: boolean;
  currentUserId?: string;
  className?: string;
};

/** Sitewide urgent notifications, newest first, rendered with the shared NotificationBanners. */
export function UrgentBanner({ isAuthenticated, currentUserId, className }: UrgentBannerProps) {
  const { data } = useSWR(
    isAuthenticated ? getGetUrgentNotificationsUrl() + currentUserId : getGetPublicUrgentNotificationsUrl(),
    () => (isAuthenticated ? getUrgentNotifications() : getPublicUrgentNotifications()),
    { refreshInterval: URGENT_REFRESH_MS, revalidateOnFocus: true },
  );

  if (!data) return null;

  // Between refreshes, hide ones whose expiry has just passed.
  const now = Date.now();
  const active = data.filter((n) => !n.expireAt || new Date(n.expireAt).getTime() > now);

  return (
    <NotificationBanners
      notifications={active}
      storageKey={DISMISSED_STORAGE_KEY}
      ariaLabel="Urgent announcements"
      className={className}
    />
  );
}
