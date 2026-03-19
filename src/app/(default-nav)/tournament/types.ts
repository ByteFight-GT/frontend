export type TournamentStatus = "PENDING" | "ACTIVE" | "COMPLETE";
export type MatchState = "PENDING" | "ACTIVE" | "COMPLETE" | "SKIPPED";
export type BracketType = "WINNERS" | "LOSERS";

export type Tournament = {
	uuid: string;
	competitionSlug: string;
	name: string;
	status: TournamentStatus;
	maxTeams: number;
	bracketSize: number;
	firstPlaceTeamName?: string | null;
	secondPlaceTeamName?: string | null;
};

export type TournamentTeam = {
	teamUuid: string;
	teamName: string;
	seed: number;
};


export type TournamentEntry = {
	entryId: number;
	team: TournamentTeam;
	losses: number;
	status: "ACTIVE" | "ELIMINATED";
};

export type MatchGame = {
	gameNumber: number;
	gameMatchUuid: string;
	gameMatchStatus: string;
};

export type TeamSlot = TournamentTeam | 'bye' | null; // null means TBD, 'bye' means a bye slot

export type TournamentMatch = {
	matchId: number;
	bracketType: BracketType; // winner or loser
	roundNumber: number;
	teams: TeamSlot[];
	state: MatchState;
	bestOf: number;
	teamWins: number[]; // parallel array to teams, indicating number of wins each team has in this match
	winnerTeam: 1 | 2;
	nextWinnerMatchId?: number;
	nextWinnerSlot?: number;
	nextLoserMatchId?: number;
	nextLoserSlot?: number;
	games?: MatchGame[];
};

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

export type BracketYPositions = Array<Array<number>>;

export type TournamentData = {
	tournament: Tournament;
	entries: TournamentEntry[];
	matches: TournamentMatch[];
};
