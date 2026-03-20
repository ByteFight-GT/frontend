const UNCOVERED_MATCH_IDS_STORAGE_PREFIX = "bytefight:tournament:uncoveredMatchIds";

export function getUncoveredMatchIdsStorageKey(tournamentUuid: string): string {
	return `${UNCOVERED_MATCH_IDS_STORAGE_PREFIX}:${tournamentUuid}`;
}

export function readPersistedUncoveredMatchIds(storageKey: string): Set<number> {
	if (typeof window === "undefined") {
		return new Set<number>();
	}

	try {
		const raw = window.localStorage.getItem(storageKey);
		if (!raw) {
			return new Set<number>();
		}

		const parsed: unknown = JSON.parse(raw);
		if (!Array.isArray(parsed)) {
			return new Set<number>();
		}

		const validMatchIds = parsed
			.filter((value): value is number => Number.isInteger(value) && value >= 0);

		return new Set<number>(validMatchIds);
	} catch {
		return new Set<number>();
	}
}

export function persistUncoveredMatchIds(storageKey: string, uncoveredMatchIds: Set<number>): void {
	if (typeof window === "undefined") {
		return;
	}

	try {
		window.localStorage.setItem(storageKey, JSON.stringify(Array.from(uncoveredMatchIds)));
	} catch {
		// Ignore storage write failures (e.g. blocked storage mode).
	}
}
