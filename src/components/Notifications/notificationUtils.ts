import type { NotificationDto } from "@/api/model";


// localstorage key for which ids are dismissed
export const DISMISSED_STORAGE_KEY = "bytefight:notifications:dismissed";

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

export function audienceLabel(notification: NotificationDto): string {
  return notification.competitionName ?? "General";
}
