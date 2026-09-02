/**
 * Profile text fields are free-form and optional. The webserver stores (and
 * returns) whatever the player typed, so a "blank" field can arrive as null,
 * "", or whitespace-only - and whitespace is truthy, which would leak empty
 * lines and dangling separators into the layout. Normalize to null.
 */
export function cleanText(raw?: string): string | null {
	const trimmed = raw?.trim();
	return trimmed ? trimmed : null;
}
