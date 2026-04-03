export type XY = {
	x: number;
	y: number;
};

export type TournamentStatus = "PENDING" | "ACTIVE" | "COMPLETE";
export type MatchState = "PENDING" | "ACTIVE" | "COMPLETE" | "SKIPPED";
export type BracketType = "WINNERS" | "LOSERS" | "GRAND_FINAL" | "GRAND_FINAL_RESET";


export type Tournament = {
	uuid: string;
	competitionSlug: string;
	name: string;
	status: TournamentStatus;
	bracketSize: number;
	createdAt: string;
	startedAt: string | null;
	finishedAt: string | null;
	firstPlaceEntryId: number | null;
	firstPlaceTeamUuid: string | null;
	firstPlaceTeamName?: string | null;
	secondPlaceEntryId: number | null;
	secondPlaceTeamUuid: string | null;
	secondPlaceTeamName?: string | null;
};

export type TournamentEntry = {
	entryId: number;
	teamUuid: string;
	teamName: string;
	seed: number;
	losses: number;
	status: "ACTIVE" | "ELIMINATED";
};

export type MatchGameStatus = 'team_a_win' | 'team_b_win' | 'draw';
export type MatchGame = {
	gameNumber: number;
	gameMatchUuid: string;
	gameMatchStatus: MatchGameStatus;
};

export type TournamentMatch = {
	matchId: number;
	uuid: string;
	bracketType: BracketType; // winner or loser
	state: MatchState;
	roundNumber: number;
	matchIndex: number;

	teamOneEntryId: number | null;
	teamOneUuid: string | null;
	teamOneName: string | null;
	
	teamTwoEntryId: number | null;
	teamTwoUuid: string | null;
	teamTwoName: string | null;

	winnerEntryId: number | null;
	loserEntryId: number | null;
	
	seriesLength: number;
	teamOneSeriesWins: number;
	teamTwoSeriesWins: number;
	games: MatchGame[];
	
	nextWinnerMatchId: number | null;
	nextWinnerSlot: number | null;
	nextLoserMatchId: number | null;
	nextLoserSlot: number | null;
};

export type ParentMatch = {
	parentType: 'fromsame' | 'fromupper';
	match: TournamentMatch;
}

export type ConnectorLineData = { 
	src: XY, 
	dest: XY, 
	srcMatch: TournamentMatch, 
	destMatch: TournamentMatch
}

/** 
 * Basically a level-wise traversal of the "tree" that is either the upper or lower bracket.
 * Upper bracket should be a clean binary tree, lower bracket is kinda the same except some of the
 * nodes only have one "parent match" (child in tree terms)
 * 
 * Each inner array is a round, with the matches in order from top to bottom in terms of layout
 * index 0 is first round (with most matches), last index is final round (with 1 match)
 * 
 * Byes will be treated as phantom rounds, and are represented as null
 */
export type BracketStructure = Array<Array<TournamentMatch | null>>; 

export type TournamentData = {
	tournament: Tournament;
	entries: TournamentEntry[];
	matches: TournamentMatch[];
};
