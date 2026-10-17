"use client";

import useSWR, { useSWRConfig } from "swr";
import {
  getGetNotificationUnreadCountUrl,
  getNotificationUnreadCount,
  markNotificationsRead,
} from "@/api/bytefight";

const UNREAD_REFRESH_MS = 60_000;

/** Unread count for the bell badge, refreshed every minute and when the tab regains focus. */
export function useUnreadNotificationCount(): number {
  const { data } = useSWR(getGetNotificationUnreadCountUrl(), () => getNotificationUnreadCount(), {
    refreshInterval: UNREAD_REFRESH_MS,
    revalidateOnFocus: true,
  });
  return data?.count ?? 0;
}

/** Marks everything read on the server and zeroes every mounted badge right away. */
export function useMarkNotificationsRead(): () => Promise<void> {
  const { mutate } = useSWRConfig();
  return async () => {
    await markNotificationsRead();
    await mutate(getGetNotificationUnreadCountUrl(), { count: 0 }, { revalidate: false });
  };
}
