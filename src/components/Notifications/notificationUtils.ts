import type { NotificationDto } from "@/api/model";

/** Rough plain-text version of a markdown body, for one- or two-line previews. */
export function markdownPreview(body: string): string {
  return body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, "")
    .replace(/[*_~`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Competition name for scoped notifications, "Site-wide" otherwise. */
export function audienceLabel(notification: NotificationDto): string {
  return notification.competitionName ?? "Site-wide";
}
