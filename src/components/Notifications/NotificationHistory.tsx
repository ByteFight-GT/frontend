"use client";

import { useEffect, useRef, useState } from "react";
import useSWR from "swr";
import { getGetNotificationFeedUrl, getNotificationFeed } from "@/api/bytefight";
import type { NotificationDto } from "@/api/model";
import { Button } from "../Button/Button";
import { ErrorBlock } from "../ErrorBlock";
import { LoadingBlock } from "../LoadingBlock";
import { NotificationDialog } from "./NotificationDialog";
import { NotificationItem } from "./NotificationItem";
import { useMarkNotificationsRead } from "./useNotifications";

const PAGE_SIZE = 20;

/** Paginated notification history for the /notifications page. Viewing it marks everything read. */
export function NotificationHistory({ userId }: { userId: string | undefined }) {
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<NotificationDto | null>(null);
  const markAllRead = useMarkNotificationsRead(userId);
  const markedRead = useRef(false);

  const params = { page, size: PAGE_SIZE };
  // No focus revalidation: a refetch after mark-read would clear the unread highlights.
  const { data, error, isLoading, isValidating } = useSWR(
    [getGetNotificationFeedUrl(params), userId],
    () => getNotificationFeed(params),
    { revalidateOnFocus: false, keepPreviousData: true },
  );

  const items = data?.content ?? [];
  const totalPages = data?.page?.totalPages ?? 0;

  // The pager sits below the list, so jump back to the top of the new page.
  function goToPage(next: number) {
    setPage(next);
    window.scrollTo({ top: 0 });
  }

  // Waits for the fetch to finish: data cached from an earlier visit can show nothing unread
  // even though new notifications have arrived since.
  useEffect(() => {
    if (markedRead.current || !data || isValidating) return;
    markedRead.current = true;
    if ((data.content ?? []).some((notification) => notification.unread)) {
      markAllRead().catch(() => {
        markedRead.current = false;
      });
    }
  }, [data, isValidating, markAllRead]);

  if (error) return <ErrorBlock>Couldn&apos;t load notifications.</ErrorBlock>;
  if (isLoading && !data) return <LoadingBlock />;

  return (
    <div className="flex flex-col gap-4">
      {items.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">You&apos;re all caught up.</p>
      ) : (
        <ul className="flex flex-col divide-y divide-border rounded-lg border border-border">
          {items.map((notification) => (
            <li key={notification.id}>
              <button
                type="button"
                onClick={() => setSelected(notification)}
                className={`w-full cursor-pointer px-4 py-3 transition hover:bg-secondary ${notification.unread ? "bg-secondary/60" : ""}`}
              >
                <NotificationItem notification={notification} unread={notification.unread} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <Button variant="outline" disabled={page === 0} onClick={() => goToPage(page - 1)}>
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {page + 1} of {totalPages}
          </span>
          <Button variant="outline" disabled={page + 1 >= totalPages} onClick={() => goToPage(page + 1)}>
            Next
          </Button>
        </div>
      )}

      <NotificationDialog notification={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
