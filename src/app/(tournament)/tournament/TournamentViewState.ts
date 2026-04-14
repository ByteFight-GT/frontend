const UNCOVERED_MATCH_IDS_STORAGE_PREFIX = "bytefight:tournament:unveiledMapping";

export type IntramatchProgressMapping = Record<number, number>;

export function getIntramatchProgressStorageKey(tournamentUuid: string): string {
	return `BYTEFIGHTTOURNAMENT_${UNCOVERED_MATCH_IDS_STORAGE_PREFIX}:${tournamentUuid}`;
}

export function readIntramatchProgress(storageKey: string): IntramatchProgressMapping {
	try {
		const raw = window.localStorage.getItem(storageKey);
		if (!raw) {
			return {};
		}

		const parsed: unknown = JSON.parse(raw);

		if (typeof parsed !== "object" || parsed === null) {
			return {};
		}

		const progress: IntramatchProgressMapping = {};
		for (const [matchIdKey, unveiledCount] of Object.entries(parsed)) {
			progress[Number(matchIdKey)] = Math.floor(unveiledCount);
		}

		return progress;
	} catch {
		return {};
	}
}

export function saveIntramatchProgress(storageKey: string, unveiledMapping: IntramatchProgressMapping): void {
	try {
		window.localStorage.setItem(storageKey, JSON.stringify(unveiledMapping));
	} catch {
		// Ignore storage write failures (e.g. blocked storage mode).
	}
}
