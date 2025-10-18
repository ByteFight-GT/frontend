export const statusColors = new Map([
	['WON', 'var(--win-color)'],
	['LOST', 'var(--loss-color)'],
	['DRAW', 'var(--draw-color)'],
	['WAITING', 'var(--muted-foreground)'],
]);

export function formatDateTime(dateTimeString: string) {
	const options: Intl.DateTimeFormatOptions = {
		month: 'long',
		day: 'numeric',
		hour: 'numeric',
		minute: 'numeric',
	};
	const date = new Date(dateTimeString);
	return date.toLocaleString(undefined, options);
}

export function formatPlural(count: number, singular: string, plural: string) {
	const noun = count === 1? singular : plural;
	return `${count} ${noun}`;
}

/**
 * Returns a human-readable string representing the time elapsed since the given date.
 * 
 * Clamps/rounds to largest unit, and shows it without decimals (e.g. 24s, 5m, 3h, 2d, 4mo, 1y)
 */
export function timeAgo(sinceDate: Date): string {
	const now = new Date();
	const secondsAgo = Math.floor((now.getTime() - sinceDate.getTime()) / 1000);
	if (secondsAgo < 60) {
		return `${secondsAgo}s`;
	} else if (secondsAgo < 3600) {
		const minutes = Math.floor(secondsAgo / 60);
		return `${minutes}m`;
	} else if (secondsAgo < 86400) {
		const hours = Math.floor(secondsAgo / 3600);
		return `${hours}h`;
	} else if (secondsAgo < 2592000) {
		const days = Math.floor(secondsAgo / 86400);
		return `${days}d`;
	} else if (secondsAgo < 31536000) {
		const months = Math.floor(secondsAgo / 2592000);
		return `${months}mo`;
	} else {
		const years = Math.floor(secondsAgo / 31536000);
		return `${years}y`;
	}
}

export function randomChoice(arr: Array<any>) {
	const index = Math.floor(Math.random() * arr.length);
	return arr[index];
}
