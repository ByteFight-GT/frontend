"use client";

import React from "react";
import type { TournamentData, XY } from "./types";

import { BracketManager, getMatchCardPositions, getMatchCardsBoundingBox } from "./BracketManager";
import {
  getUncoveredMatchIdsStorageKey,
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

  // Matches in this set are "uncovered" and can show full details/scores.
  uncoveredMatchIds: Set<number>;
  setUncoveredMatchIds: React.Dispatch<React.SetStateAction<Set<number>>>;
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
  const [uncoveredMatchIds, setUncoveredMatchIds] = React.useState<Set<number>>(() =>
    readPersistedUncoveredMatchIds(uncoveredMatchIdsStorageKey)
  );

  React.useEffect(() => {
    persistUncoveredMatchIds(uncoveredMatchIdsStorageKey, uncoveredMatchIds);
  }, [uncoveredMatchIdsStorageKey, uncoveredMatchIds]);

  const isMatchUncovered = React.useCallback((matchId: number) => {
    return uncoveredMatchIds.has(matchId);
  }, [uncoveredMatchIds]);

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
    uncoveredMatchIds,
    setUncoveredMatchIds,
    isMatchUncovered,
  } satisfies UseBracketValue), [
    ready,
    whichBracket,
    upperBracketCardPositions,
    lowerBracketCardPositions,
    upperBracketBoundingBox,
    lowerBracketBoundingBox,
    hoveringTeamId,
    uncoveredMatchIds,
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
