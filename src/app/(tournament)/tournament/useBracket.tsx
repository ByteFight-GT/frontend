"use client";

import React from "react";
import type { Tournament, TournamentData, TournamentMatch, XY } from "./types";

import { BracketManager, getMatchCardPositions, getMatchCardsBoundingBox } from "./BracketManager";
import {
  getUncoveredMatchIdsStorageKey,
  type UncoveredMatchProgress,
  persistUncoveredMatchIds,
  readPersistedUncoveredMatchIds,
} from "./TournamentViewState";


// Static bracket layout data - rarely changes
export type BracketLayoutContextValue = {
  bracketManagerRef: React.RefObject<BracketManager | null>;
  ready: boolean;
  tournament: Tournament,
  matches: TournamentMatch[];
  upperBracketCardPositions: Record<number, XY>;
  lowerBracketCardPositions: Record<number, XY>;
  upperBracketBoundingBox: XY | null;
  lowerBracketBoundingBox: XY | null;
};

// Game state that changes frequently - only needed by specific components
export type BracketGameStateContextValue = {
  uncoveredMatchIds: UncoveredMatchProgress;
  setUncoveredMatchIds: React.Dispatch<React.SetStateAction<UncoveredMatchProgress>>;
  getUnveiledGameCount: (matchId: number) => number;
  setUnveiledGameCount: (matchId: number, unveiledGameCount: number) => void;
  incrementUnveiledGameCount: (matchId: number) => void;
  decrementUnveiledGameCount: (matchId: number) => void;
  isMatchFullyUnveiled: (matchId: number) => boolean;
};

// UI state for hover/selection
export type BracketUIContextValue = {
  whichBracket: "upper" | "lower" | "grandfinals" ;
  setWhichBracket: React.Dispatch<React.SetStateAction<"upper" | "lower" | "grandfinals">>;
  hoveringTeamId: string | null;
  setHoveringTeamId: React.Dispatch<React.SetStateAction<string | null>>;
  currentlyViewedMatch: TournamentMatch[][number] | null;
  setCurrentlyViewedMatch: React.Dispatch<React.SetStateAction<TournamentMatch[][number] | null>>;
  isMatchDetailsExpanded: boolean;
  setIsMatchDetailsExpanded: React.Dispatch<React.SetStateAction<boolean>>;
};

// Backward-compatible composite type
export type UseBracketValue = BracketLayoutContextValue & BracketGameStateContextValue & BracketUIContextValue;

const BracketLayoutContext = React.createContext<BracketLayoutContextValue | undefined>(undefined);
const BracketGameStateContext = React.createContext<BracketGameStateContextValue | undefined>(undefined);
const BracketUIContext = React.createContext<BracketUIContextValue | undefined>(undefined);

type BracketProviderProps = {
  children: React.ReactNode;
  tournamentData: TournamentData;
};

export function BracketProvider(props: BracketProviderProps) {
  const defaultVisibleMatches = React.useMemo<UncoveredMatchProgress>(() => {
    return props.tournamentData.matches.reduce((acc, match) => {
      if (match.bracketType === "WINNERS" && match.roundNumber === 0) {
        acc[match.matchId] = 0;
      }

      return acc;
    }, {} as UncoveredMatchProgress);
  }, [props.tournamentData.matches]);

  const uncoveredMatchIdsStorageKey = React.useMemo(
    () => getUncoveredMatchIdsStorageKey(props.tournamentData.tournament.uuid),
    [props.tournamentData.tournament.uuid]
  );

  const bracketManagerRef = React.useRef<BracketManager>(null);

  // ===== Layout state (static, set once) =====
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

  React.useEffect(() => {

    bracketManagerRef.current = new BracketManager(props.tournamentData.matches);

    const upperPositions = getMatchCardPositions(bracketManagerRef.current.upperBracket);
    setUpperBracketCardPositions(upperPositions);

    const lowerPositions = getMatchCardPositions(bracketManagerRef.current.lowerBracket);
    setLowerBracketCardPositions(lowerPositions);

    setUpperBracketBoundingBox(getMatchCardsBoundingBox(upperPositions));
    setLowerBracketBoundingBox(getMatchCardsBoundingBox(lowerPositions)
    )
  }, [props.tournamentData.matches]);

  // Memoize layout context - changes rarely, so components subscribed to this won't re-render often
  const layoutValue = React.useMemo<BracketLayoutContextValue>(() => ({
    bracketManagerRef,
    ready,
    tournament: props.tournamentData.tournament,
    matches: props.tournamentData.matches,
    upperBracketCardPositions,
    lowerBracketCardPositions,
    upperBracketBoundingBox,
    lowerBracketBoundingBox,
  }), [
    ready,
    upperBracketCardPositions,
    lowerBracketCardPositions,
    upperBracketBoundingBox,
    lowerBracketBoundingBox,
    props.tournamentData.matches,
    props.tournamentData.tournament,
  ]);

  // ===== UI state (hover, current selection) =====
  const [whichBracket, setWhichBracket] = React.useState<BracketUIContextValue["whichBracket"]>("upper");
  const [hoveringTeamId, setHoveringTeamId] = React.useState<string | null>(null);
  const [currentlyViewedMatch, setCurrentlyViewedMatch] = React.useState<TournamentMatch | null>(null);
  const [isMatchDetailsExpanded, setIsMatchDetailsExpanded] = React.useState(true);

  // Auto-expand match details when a new match is selected
  React.useEffect(() => {
    if (currentlyViewedMatch) {
      setIsMatchDetailsExpanded(true);
    }
  }, [currentlyViewedMatch]);

  const uiValue = React.useMemo<BracketUIContextValue>(() => ({
    whichBracket,
    setWhichBracket,
    hoveringTeamId,
    setHoveringTeamId,
    currentlyViewedMatch,
    setCurrentlyViewedMatch,
    isMatchDetailsExpanded,
    setIsMatchDetailsExpanded,
  }), [whichBracket, hoveringTeamId, currentlyViewedMatch, isMatchDetailsExpanded]);

  // ===== Game state (progress, uncovered matches) =====
  const [uncoveredMatchIds, setUncoveredMatchIds] = React.useState<UncoveredMatchProgress>(() => {
    const persisted = readPersistedUncoveredMatchIds(uncoveredMatchIdsStorageKey);
    return {
      ...defaultVisibleMatches,
      ...persisted,
    };
  });

  React.useEffect(() => {
    const persisted = readPersistedUncoveredMatchIds(uncoveredMatchIdsStorageKey);
    setUncoveredMatchIds({
      ...defaultVisibleMatches,
      ...persisted,
    });
  }, [defaultVisibleMatches, uncoveredMatchIdsStorageKey]);

  React.useEffect(() => {
    persistUncoveredMatchIds(uncoveredMatchIdsStorageKey, uncoveredMatchIds);
  }, [uncoveredMatchIdsStorageKey, uncoveredMatchIds]);

  const matchesById = React.useMemo(() => {
    const byId: Record<number, TournamentMatch> = {};
    for (const match of props.tournamentData.matches) {
      byId[match.matchId] = match;
    }
    return byId;
  }, [props.tournamentData.matches]);

  const getMaxUnveiledGameCount = React.useCallback((matchId: number) => {
    const match = matchesById[matchId];
    if (!match) {
      return 0;
    }

    if (Array.isArray(match.games) && match.games.length > 0) {
      return match.games.length;
    }

    const decidingGameCount = (match.teamOneSeriesWins ?? 0) + (match.teamTwoSeriesWins ?? 0);
    if (decidingGameCount > 0) {
      return decidingGameCount;
    }

    return match.seriesLength;
  }, [matchesById]);

  const getUnveiledGameCount = React.useCallback((matchId: number) => {
    return uncoveredMatchIds[matchId] ?? -1;
  }, [uncoveredMatchIds]);

  const setUnveiledGameCount = React.useCallback((matchId: number, unveiledGameCount: number) => {
    const maxUnveiledGameCount = getMaxUnveiledGameCount(matchId);
    const clampedUnveiledGameCount = Math.min(
      maxUnveiledGameCount,
      Math.max(0, Math.floor(unveiledGameCount))
    );

    setUncoveredMatchIds((prev) => {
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

  const isMatchFullyUnveiled = React.useCallback((matchId: number) => {
    const match = matchesById[matchId];
    if (!match) {
      return false;
    }

    // this is kinda recursive but... hopefully just log(n):
    // if any parent of this match is not fully unveiled, then this match can't be fully unveiled either
    for (const parentInfo of bracketManagerRef.current?.matchIdToParents[matchId] ?? []) {
      if (parentInfo) { // first ele of that arr might be undefined
        const parentMatchId = parentInfo.match.matchId;
        if (!isMatchFullyUnveiled(parentMatchId)) {
          return false;
        }
      }
    }

    if (match.state === "SKIPPED") {
      return true; // bye matches
    }
  
    const unveiledGameCount = getUnveiledGameCount(matchId);
    return unveiledGameCount >= match.games.length;
  }, [getUnveiledGameCount, matchesById]);

  const gameStateValue = React.useMemo<BracketGameStateContextValue>(() => ({
    uncoveredMatchIds,
    setUncoveredMatchIds,
    getUnveiledGameCount,
    setUnveiledGameCount,
    incrementUnveiledGameCount,
    decrementUnveiledGameCount,
    isMatchFullyUnveiled,
  }), [
    uncoveredMatchIds,
    getUnveiledGameCount,
    setUnveiledGameCount,
    incrementUnveiledGameCount,
    decrementUnveiledGameCount,
    isMatchFullyUnveiled,
  ]);

	return (
		<BracketLayoutContext.Provider value={layoutValue}>
      <BracketGameStateContext.Provider value={gameStateValue}>
        <BracketUIContext.Provider value={uiValue}>
          {props.children}
        </BracketUIContext.Provider>
      </BracketGameStateContext.Provider>
		</BracketLayoutContext.Provider>
	);
}

/**
 * Hook for all state/data related to the bracket and tournament.
 * Combines all three contexts for backward compatibility.
 */
export function useBracket(): UseBracketValue {
	const layout = React.useContext(BracketLayoutContext);
	const gameState = React.useContext(BracketGameStateContext);
	const ui = React.useContext(BracketUIContext);

	if (!layout) {
		throw new Error("useBracket must be used in a child of a BracketProvider! (missing layout context)");
	}
	if (!gameState) {
		throw new Error("useBracket must be used in a child of a BracketProvider! (missing game state context)");
	}
	if (!ui) {
		throw new Error("useBracket must be used in a child of a BracketProvider! (missing ui context)");
	}

  return { ...layout, ...gameState, ...ui };
}

/**
 * Hook for game state only - use this in MatchCard to only re-render when match progress changes
 */
export function useBracketGameState(): BracketGameStateContextValue {
	const context = React.useContext(BracketGameStateContext);
	if (!context) {
		throw new Error("useBracketGameState must be used in a child of a BracketProvider!");
	}
	return context;
}

/**
 * Hook for layout data only - use in BracketBoard components for stable positional data
 */
export function useBracketLayout(): BracketLayoutContextValue {
	const context = React.useContext(BracketLayoutContext);
	if (!context) {
		throw new Error("useBracketLayout must be used in a child of a BracketProvider!");
	}
	return context;
}

/**
 * Hook for UI state only - use for hover/selection state
 */
export function useBracketUI(): BracketUIContextValue {
	const context = React.useContext(BracketUIContext);
	if (!context) {
		throw new Error("useBracketUI must be used in a child of a BracketProvider!");
	}
	return context;
}
