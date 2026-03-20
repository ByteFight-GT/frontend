"use client";

import React from "react";
import type { TournamentData, TournamentMatch, XY } from "./types";

import { BracketManager, getMatchCardPositions, getMatchCardsBoundingBox } from "./BracketManager";
import {
  getUncoveredMatchIdsStorageKey,
  type UncoveredMatchProgress,
  persistUncoveredMatchIds,
  readPersistedUncoveredMatchIds,
} from "./TournamentViewState";
import _TOURNAMENT_SAMPLE_DATA from "./TEST_DATA.json";
const TOURNAMENT_SAMPLE_DATA = _TOURNAMENT_SAMPLE_DATA as TournamentData;

export type UseBracketValue = {
  bracketManagerRef: React.RefObject<BracketManager | null>;

  ready: boolean; // whether the bracket data is ready to be rendered (after fetching and processing)
  whichBracket: "upper" | "lower";
  setWhichBracket: React.Dispatch<React.SetStateAction<"upper" | "lower">>;

  tournament: TournamentData["tournament"];
  matches: TournamentData["matches"];
  upperBracketCardPositions: Record<number, XY>;
  lowerBracketCardPositions: Record<number, XY>;
  upperBracketBoundingBox: XY | null;
  lowerBracketBoundingBox: XY | null;

  hoveringTeamId: string | null;
  setHoveringTeamId: React.Dispatch<React.SetStateAction<string | null>>;

  currentlyViewedMatch: TournamentData["matches"][number] | null;
  setCurrentlyViewedMatch: React.Dispatch<React.SetStateAction<TournamentData["matches"][number] | null>>;

  // Matches in this set are "uncovered" and can show full details/scores.
  // Value is the number of games unveiled to the audience for each match.
  uncoveredMatchIds: UncoveredMatchProgress;
  setUncoveredMatchIds: React.Dispatch<React.SetStateAction<UncoveredMatchProgress>>;
  getUnveiledGameCount: (matchId: number) => number;
  setUnveiledGameCount: (matchId: number, unveiledGameCount: number) => void;
  incrementUnveiledGameCount: (matchId: number) => void;
  decrementUnveiledGameCount: (matchId: number) => void;
  isMatchUncovered: (matchId: number) => boolean;
};

const BracketContext = React.createContext<UseBracketValue | undefined>(undefined);
export function BracketProvider(props: {children: React.ReactNode}) {
  const uncoveredMatchIdsStorageKey = React.useMemo(
    () => getUncoveredMatchIdsStorageKey(TOURNAMENT_SAMPLE_DATA.tournament.uuid),
    []
  );

  const bracketManagerRef = React.useRef<BracketManager | null>(null);

  const [whichBracket, setWhichBracket] = React.useState<"upper" | "lower">("upper");

  const [upperBracketCardPositions, setUpperBracketCardPositions] = React.useState<Record<number, XY>>({});
  const [lowerBracketCardPositions, setLowerBracketCardPositions] = React.useState<Record<number, XY>>({});

  const [upperBracketBoundingBox, setUpperBracketBoundingBox] = React.useState<XY | null>(null);
  const [lowerBracketBoundingBox, setLowerBracketBoundingBox] = React.useState<XY | null>(null);


  const ready = React.useMemo(() => {
    return (
      !!bracketManagerRef.current &&
      Object.keys(upperBracketCardPositions).length > 0 &&
      Object.keys(lowerBracketCardPositions).length > 0 &&
      upperBracketBoundingBox !== null &&
      lowerBracketBoundingBox !== null
    )
  }, [
    upperBracketCardPositions, 
    lowerBracketCardPositions, 
    upperBracketBoundingBox, 
    lowerBracketBoundingBox
  ]);


  // fetch tournament data and compute brackets
  React.useEffect(() => {
    // TEMP: using test data for now, in the future pull from backend
    const tournamentData = TOURNAMENT_SAMPLE_DATA;

    bracketManagerRef.current = new BracketManager(tournamentData.matches);

    const upperPositions = getMatchCardPositions(bracketManagerRef.current.upperBracket);
    setUpperBracketCardPositions(upperPositions);

    const lowerPositions = getMatchCardPositions(bracketManagerRef.current.lowerBracket);
    setLowerBracketCardPositions(lowerPositions);

    setUpperBracketBoundingBox(getMatchCardsBoundingBox(upperPositions));
    setLowerBracketBoundingBox(getMatchCardsBoundingBox(lowerPositions)
    )
  }, []);

  const [hoveringTeamId, setHoveringTeamId] = React.useState<string | null>(null);
  const [currentlyViewedMatch, setCurrentlyViewedMatch] = React.useState<TournamentMatch | null>(null);
  const [uncoveredMatchIds, setUncoveredMatchIds] = React.useState<UncoveredMatchProgress>(() =>
    readPersistedUncoveredMatchIds(uncoveredMatchIdsStorageKey)
  );

  React.useEffect(() => {
    persistUncoveredMatchIds(uncoveredMatchIdsStorageKey, uncoveredMatchIds);
  }, [uncoveredMatchIdsStorageKey, uncoveredMatchIds]);

  const matchesById = React.useMemo(() => {
    const byId: Record<number, TournamentMatch> = {};
    for (const match of TOURNAMENT_SAMPLE_DATA.matches) {
      byId[match.matchId] = match;
    }
    return byId;
  }, []);

  const getMaxUnveiledGameCount = React.useCallback((matchId: number) => {
    const match = matchesById[matchId];
    if (!match) {
      return 0;
    }

    if (Array.isArray(match.games) && match.games.length > 0) {
      return match.games.length;
    }

    const decidingGameCount = (match.teamWins[0] ?? 0) + (match.teamWins[1] ?? 0);
    if (decidingGameCount > 0) {
      return decidingGameCount;
    }

    return Math.max(0, match.bestOf ?? 0);
  }, [matchesById]);

  const getUnveiledGameCount = React.useCallback((matchId: number) => {
    return uncoveredMatchIds[matchId] ?? 0;
  }, [uncoveredMatchIds]);

  const setUnveiledGameCount = React.useCallback((matchId: number, unveiledGameCount: number) => {
    const maxUnveiledGameCount = getMaxUnveiledGameCount(matchId);
    const clampedUnveiledGameCount = Math.min(
      maxUnveiledGameCount,
      Math.max(0, Math.floor(unveiledGameCount))
    );

    setUncoveredMatchIds((prev) => {
      if (clampedUnveiledGameCount === 0) {
        if (!(matchId in prev)) {
          return prev;
        }

        const next = { ...prev };
        delete next[matchId];
        return next;
      }

      if (prev[matchId] === clampedUnveiledGameCount) {
        return prev;
      }

      return {
        ...prev,
        [matchId]: clampedUnveiledGameCount,
      };
    });
  }, [getMaxUnveiledGameCount]);

  const incrementUnveiledGameCount = React.useCallback((matchId: number) => {
    setUnveiledGameCount(matchId, getUnveiledGameCount(matchId) + 1);
  }, [getUnveiledGameCount, setUnveiledGameCount]);

  const decrementUnveiledGameCount = React.useCallback((matchId: number) => {
    setUnveiledGameCount(matchId, getUnveiledGameCount(matchId) - 1);
  }, [getUnveiledGameCount, setUnveiledGameCount]);

  const isMatchUncovered = React.useCallback((matchId: number) => {
    const match = matchesById[matchId];
    if (!match) {
      return false;
    }

    const team1Wins = match.teamWins[0] ?? 0;
    const team2Wins = match.teamWins[1] ?? 0;

    // A match result can be revealed once enough games are unveiled to determine the winner.
    const decidingGameCount = team1Wins + team2Wins;
    if (decidingGameCount <= 0) {
      return false;
    }

    const unveiledGameCount = uncoveredMatchIds[matchId] ?? 0;
    return unveiledGameCount >= decidingGameCount;
  }, [matchesById, uncoveredMatchIds]);

	const value = React.useMemo(() => ({
    bracketManagerRef,
    ready,
  whichBracket,
  setWhichBracket,
  tournament: TOURNAMENT_SAMPLE_DATA.tournament,
  matches: TOURNAMENT_SAMPLE_DATA.matches,
    upperBracketCardPositions,
    lowerBracketCardPositions,
    upperBracketBoundingBox,
    lowerBracketBoundingBox,
    hoveringTeamId,
    setHoveringTeamId,
    currentlyViewedMatch,
    setCurrentlyViewedMatch,
    uncoveredMatchIds,
    setUncoveredMatchIds,
    getUnveiledGameCount,
    setUnveiledGameCount,
    incrementUnveiledGameCount,
    decrementUnveiledGameCount,
    isMatchUncovered,
  } satisfies UseBracketValue), [
    ready,
    whichBracket,
    upperBracketCardPositions,
    lowerBracketCardPositions,
    upperBracketBoundingBox,
    lowerBracketBoundingBox,
    hoveringTeamId,
    currentlyViewedMatch,
    uncoveredMatchIds,
    getUnveiledGameCount,
    setUnveiledGameCount,
    incrementUnveiledGameCount,
    decrementUnveiledGameCount,
    isMatchUncovered
  ]);

	return (
		<BracketContext.Provider value={value}>
			{props.children}
		</BracketContext.Provider>
	);
}

// ---------------


/**
 * Hook for all state/data related to the bracket and tournament.
 * Stores things like the tournament data itself (metadata, matches, teams)
 * as well as ui stuff like hover state, etc.
 */
export function useBracket(): UseBracketValue {
	const context = React.useContext(BracketContext);
	if (!context) {
		throw new Error("useBracket must be used in a child of a BracketProvider! (to get bracket data)");
	}

  return context;
}

export { TOURNAMENT_SAMPLE_DATA as tournament_sample_data };
