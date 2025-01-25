export interface TeamData {
    name: string;
    created: string;
    elo: number;
    members: string[];
    quote: string;
    stats: {
        wins: number;
        losses: number;
        winRate: number;
    };
    eloHistory: { date: string; elo: number }[];
}

export interface Leaderboard {
    rank: number,
    team: string,
    members: string[],
    elo: number
    quote: string
}

export interface User {
    name: string,
    email: string,
    joinDate: string,
    team: string,
    has_team: boolean,
    wins: number,
    badges: string[];
}

export interface Competition {
    title: string;
    numberOfTeams: number;
    status: string;
    startDate: string;
    endDate: string;
  }
