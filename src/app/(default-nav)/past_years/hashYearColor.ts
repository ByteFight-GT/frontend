/** deterministic year->hsl "hash" function lol */
export function yearToColor(year: number): string {
  const hue = (year * 137.508) % 360; // golden angle!!
  return `hsl(${hue}, 65%, 80%)`;
}