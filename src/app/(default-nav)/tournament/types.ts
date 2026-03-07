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

export type TournamentMatch = {
	matchId: number;
	bracketType: BracketType; // winner or loser
	roundNumber: number;
	indexInRound: number;
	teams: (TournamentTeam | null)[];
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

export type TournamentData = {
	tournament: Tournament;
	entries: TournamentEntry[];
	matches: TournamentMatch[];
};
