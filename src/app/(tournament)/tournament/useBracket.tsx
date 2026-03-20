"use client";

import React from "react";
import type { TournamentData, XY } from "./types";

import { BracketManager, getMatchCardPositions, getMatchCardsBoundingBox } from "./BracketManager";
import _TOURNAMENT_SAMPLE_DATA from "./TEST_DATA.json";
const TOURNAMENT_SAMPLE_DATA = _TOURNAMENT_SAMPLE_DATA as TournamentData;

export type UseBracketValue = {
  bracketManagerRef: React.RefObject<BracketManager | null>;

  ready: boolean; // whether the bracket data is ready to be rendered (after fetching and processing)
  upperBracketCardPositions: Record<number, XY>;
  lowerBracketCardPositions: Record<number, XY>;
  upperBracketBoundingBox: XY | null;
  lowerBracketBoundingBox: XY | null;

  hoveringTeamId: string | null;
  setHoveringTeamId: React.Dispatch<React.SetStateAction<string | null>>;
};

const BracketContext = React.createContext<UseBracketValue | undefined>(undefined);
export function BracketProvider(props: {children: React.ReactNode}) {

  const bracketManagerRef = React.useRef<BracketManager | null>(null);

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

	const value = React.useMemo(() => ({
    bracketManagerRef,
    ready,
    upperBracketCardPositions,
    lowerBracketCardPositions,
    upperBracketBoundingBox,
    lowerBracketBoundingBox,
    hoveringTeamId,
    setHoveringTeamId,
  } satisfies UseBracketValue), [
    ready,
    upperBracketCardPositions,
    lowerBracketCardPositions,
    upperBracketBoundingBox,
    lowerBracketBoundingBox,
    hoveringTeamId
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
