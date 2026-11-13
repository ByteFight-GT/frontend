"use client";

import useSWR, { useSWRConfig } from "swr";
import {
  getGetNotificationUnreadCountUrl,
  getNotificationUnreadCount,
  markNotificationsRead,
} from "@/api/bytefight";

const UNREAD_REFRESH_MS = 60_000;

/**
 * The SWR cache outlives sign-out (it's a client-side navigation), so per-user notification keys
 * include the user id to stop one account seeing another's cached data.
 */
function unreadCountKey(userId: string | undefined) {
  return [getGetNotificationUnreadCountUrl(), userId] as const;
}

/** Unread count for the bell badge, refreshed every minute and when the tab regains focus. */
export function useUnreadNotificationCount(userId: string | undefined): number {
  const { data } = useSWR(unreadCountKey(userId), () => getNotificationUnreadCount(), {
    refreshInterval: UNREAD_REFRESH_MS,
    revalidateOnFocus: true,
  });
  return data?.count ?? 0;
}

/** Marks everything read on the server and zeroes every mounted badge right away. */
export function useMarkNotificationsRead(userId: string | undefined): () => Promise<void> {
  const { mutate } = useSWRConfig();
  return async () => {
    await markNotificationsRead();
    await mutate(unreadCountKey(userId), { count: 0 }, { revalidate: false });
  };
}
