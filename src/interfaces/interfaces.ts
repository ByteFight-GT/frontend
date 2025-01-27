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
    status: string;
    startDate: string;
    endDate: string;
  }

  export interface Page<T> {
    content: T;
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    sort: {
        sorted: boolean;
        unsorted: boolean;
        empty: boolean;
    };
    first: boolean;
    last: boolean;
    numberOfElements: number;
    pageable: {
        sort: {
            sorted: boolean;
            unsorted: boolean;
            empty: boolean;
        };
        offset: number;
        pageNumber: number;
        pageSize: number;
        paged: boolean;
        unpaged: boolean;
    };
}

export interface Leaderboard {
    teamId: number;
    teamName: string;
    rank: number;
    glicko: number;
    members: string[];
    quote: string;
    // Add other properties as needed
}