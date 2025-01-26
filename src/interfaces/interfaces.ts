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
    teamId: number;
    rank: number;
    glicko: number;
    teamName: string;
    createdAt: string;
    members: string[];
    quote: string;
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
