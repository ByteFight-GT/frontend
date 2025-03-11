import { metadata } from "@/app/(default-nav)/layout";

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
    startDate: string;
    endDate: string;
  }

  export interface Metadata {
    number: number;
    size: number;
    totalElements: number;
    totalPages: number;
  }

  export interface Page<T> {
    content: T;
    page: Metadata;
    };

export interface Leaderboard {
    teamId: string;
    teamName: string;
    rank: number;
    glicko: number;
    members: string[];
    quote: string;
    // Add other properties as needed
}

export enum MatchReason {
    VALIDATION = "VALIDATION",
    SCRIMMAGE = "SCRIMMAGE",
    LADDER = "LADDER",
    TOURNAMENT = "TOURNAMENT",
    UNKNOWN = "UNKNOWN"
  }
  
  export interface MatchSubmissionRequest {
    team1Id: number;
    team2Id: number;
    submission1Id: number;
    submission2Id: number;
    reason: MatchReason;
    map: string;
  }