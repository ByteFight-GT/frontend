"use client";

import React from "react";
import type { TournamentData } from "./types";

import _TOURNAMENT_SAMPLE_DATA from "./TEST_DATA.json";
const TOURNAMENT_SAMPLE_DATA = _TOURNAMENT_SAMPLE_DATA as TournamentData;

type TournamentContextValue = {
  tournament: TournamentData["tournament"];
  entries: TournamentData["entries"];
  matches: TournamentData["matches"];
};

const TournamentContext = React.createContext<TournamentContextValue | undefined>(undefined);
export function TournamentProvider(props: {children: React.ReactNode}) {
	return (
		<TournamentContext.Provider value={{ 
      tournament: TOURNAMENT_SAMPLE_DATA.tournament,
      entries: TOURNAMENT_SAMPLE_DATA.entries,
      matches: TOURNAMENT_SAMPLE_DATA.matches,
    }}>
			{props.children}
		</TournamentContext.Provider>
	);
}

// ---------------

export type UseBracketValue = {
  tournament: TournamentData["tournament"];
  entries: TournamentData["entries"];
  matches: TournamentData["matches"];
  hoveringTeamId: string | null;
  setHoveringTeamId: React.Dispatch<React.SetStateAction<string | null>>;
};

/**
 * Hook for all state/data related to the bracket and tournament.
 * Stores things like the tournament data itself (metadata, matches, teams)
 * as well as ui stuff like hover state, etc.
 */
export function useBracket(): UseBracketValue {
	const context = React.useContext(TournamentContext);
	if (!context) {
		throw new Error("useBracket must be used in a child of a TournamentProvider! (to get tournament data)");
	}

  const [hoveringTeamId, setHoveringTeamId] = React.useState<string | null>(null);

	return {
    tournament: context.tournament,
    entries: context.entries,
    matches: context.matches,
    hoveringTeamId,
    setHoveringTeamId,
  };
}

export { TOURNAMENT_SAMPLE_DATA as tournament_sample_data };
