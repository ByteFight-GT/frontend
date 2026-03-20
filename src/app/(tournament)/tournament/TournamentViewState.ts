const UNCOVERED_MATCH_IDS_STORAGE_PREFIX = "bytefight:tournament:uncoveredMatchIds";

export type UncoveredMatchProgress = Record<number, number>;

export function getUncoveredMatchIdsStorageKey(tournamentUuid: string): string {
	return `${UNCOVERED_MATCH_IDS_STORAGE_PREFIX}:${tournamentUuid}`;
}

export function readPersistedUncoveredMatchIds(storageKey: string): UncoveredMatchProgress {
	if (typeof window === "undefined") {
		return {};
	}

	try {
		const raw = window.localStorage.getItem(storageKey);
		if (!raw) {
			return {};
		}

		const parsed: unknown = JSON.parse(raw);

		if (typeof parsed !== "object" || parsed === null) {
			return {};
		}

		const progress: UncoveredMatchProgress = {};
		for (const [matchIdKey, unveiledCount] of Object.entries(parsed)) {
			const matchId = Number(matchIdKey);
			if (!Number.isInteger(matchId) || matchId < 0) {
				continue;
			}

			if (typeof unveiledCount !== "number" || !Number.isFinite(unveiledCount) || unveiledCount < 0) {
				continue;
			}

			progress[matchId] = Math.floor(unveiledCount);
		}

		return progress;
	} catch {
		return {};
	}
}

export function persistUncoveredMatchIds(storageKey: string, uncoveredMatchIds: UncoveredMatchProgress): void {
	if (typeof window === "undefined") {
		return;
	}

	try {
		window.localStorage.setItem(storageKey, JSON.stringify(uncoveredMatchIds));
	} catch {
		// Ignore storage write failures (e.g. blocked storage mode).
	}
}
