export function profilePath(username: string) {
  return `/profile/${encodeURIComponent(username)}`;
}
