"use server";

import { cookies } from "next/headers";
import apiFetch from "./apiFetch";

const WEBSERVER = process.env.NEXT_PUBLIC_WEBSERVER_URL;

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth_token')?.value;
  if (!token) return { isAuthenticated: false, user: null };

  const res = await apiFetch(`/api/v1/auth/me`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    return { isAuthenticated: false, user: null };
  }
  const user = await res.json();
  return { isAuthenticated: true, user };
}


export async function getLeaderboardPublicAll() {
  const data = await fetch(`${WEBSERVER}/api/v1/public/leaderboard/all`)
  const leaderboard = await data.json()

  return leaderboard
}

export async function getLeaderboardPublicPage(page: number, pageSize: number) {
  const data = await fetch(`${WEBSERVER}/api/v1/public/leaderboard/all/paginated?page=${page}&size=${pageSize}`)
  const leaderboard = await data.json()
  return leaderboard
}

export async function getPlayer(jwt: string) {
  const response = await fetch(`${WEBSERVER}/api/v1/player/me`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${jwt}`
    }
  });
  const player = await response.json();
  return player;
}

export async function getPlayersByTeamId(teamId: number, jwt: string) {
  console.log(`${WEBSERVER}/api/v1/player/team-id?teamId=${teamId}`)
  const response = await fetch(`${WEBSERVER}/api/v1/player/team-id?teamId=${teamId}`, {
    method: 'GET', 
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${jwt}`
    }
  });
  const players = await response.json();
  return players;
}

export async function getTeam(jwt: string) {
  const response = await fetch(`${WEBSERVER}/api/v1/team/my-team`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${jwt}`
    }
  });
  if (!response.ok) {
    if (response.status === 404) {
      return { error: 'Team not found!' };
    }
    return { error: "No team" };
  }
  const team = await response.json();
  return team;
}

export async function getPublicTeamById(teamId: string) {
  const response = await fetch(`${WEBSERVER}/api/v1/team/public/team?teamId=${teamId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    }
  });
  const team = await response.json();
  return team;
}

export async function getPublicGlickoHistory(teamId: string) {
  const response = await fetch(`${WEBSERVER}/api/v1/team/public/glicko-history?teamId=${teamId}`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
    }
  }
  );
  const history = await response.json();
  return history; 
}

export async function getMyGlickoHistory(jwt:string) {
  const response = await fetch(`${WEBSERVER}/api/v1/team/my-glicko-history`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${jwt}`
    }
  })
  const history = await response.json();
  return history;
}

export async function getMyLogs(jwt:string) { 
  const response = await fetch(`${WEBSERVER}/api/v1/game-match/my-logs`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${jwt}`
    }
  });
  const logs = await response.json();
  const some = logs;
  return some;
}
export async function getPublicLogsPage(page: number, teamId: string) {
  const data = await fetch(`${WEBSERVER}/api/v1/game-match/public/logs/paginated?teamId=${teamId}&page=${page}&size=${10}`,{
    method: 'GET',    
    headers: {
        'Content-Type': 'application/json',
    }
  });
  const logs = await data.json()
  return logs
}

export async function getMyLogsPage(jwt:string, page: number) {
  const data = await fetch(`${WEBSERVER}/api/v1/game-match/my-logs/paginated?page=${page}&size=${10}`,{
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${jwt}`
    }
  });
  const logs = await data.json()
  return logs
}

export async function getSearchedLogsPage(page: number, teamId: string, otherTeam: string, matchType: string, map: string) {
  
  const searchParams = new URLSearchParams();
  if (otherTeam) {
    searchParams.append('teamSearchParam', otherTeam);
  }
  if (matchType && matchType !== 'ALL') {
    searchParams.append('reason', matchType);
  }
  
  if (map) {
    searchParams.append('map', map);
  }

  console.log(searchParams.toString())
  console.log(`${WEBSERVER}/api/v1/public/search/match?teamId=${teamId}&page=${page}&size=${10}&${searchParams}`)
  const data = await fetch(`${WEBSERVER}/api/v1/public/search/match?teamId=${teamId}&page=${page}&size=${10}&${searchParams}`,{
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
    }
  });
  const logs = await data.json()
  console.log(logs)
  return logs
}


export async function getTeamSubmissions(jwt:string) { 
  const response = await fetch(`${WEBSERVER}/api/v1/submission/team`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${jwt}`
    }
  });
  const logs = await response.json();
  return logs;
}

export async function getTeamsWithSubmission() { 
  const response = await fetch(`${WEBSERVER}/api/v1/team/public/teams-with-submission`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
    }
  });
  const logs = await response.json();
  return logs;
}

export async function isNameExist(name: string) {
  const response = await fetch(`${WEBSERVER}/api/v1/player/public/check-username/${name}`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
    }
  });
  const logs = await response.json();
  return logs;
}

export async function getLastScheduled() {
  const response = await fetch(`${WEBSERVER}/api/v1/matches/public/last-scheduled`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
    }
  });
  if (!response.ok) {
    if (response.status === 404) {
      return { error: 'Logs not found!' };
    }
    return { error: response.statusText };
  }
  const logs = await response.json();
  return logs;
}

export async function fuzzySearchTeam(teamSearchQuery:string ) {
  const response = await fetch(`${WEBSERVER}/api/v1/matches/public/search/team?searchParam=${teamSearchQuery}`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
    }
  });
  const logs = await response.json();
  return logs;
}

export async function getNumberPlayers() {
  const response = await fetch(`${WEBSERVER}/api/v1/player/public/count`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
    }
  });
  
  const logs = await response.json();
  console.log(logs)
  return logs;  
}

export async function getNumberPlayedMatches() {
  const response = await fetch(`${WEBSERVER}/api/v1/public/game-match-log/count`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
    }
  });
  const logs = await response.json();
  return logs;  
}

export async function getStatsByTeamAndReason(teamId: number, reason: string) {
  const response = await fetch(`${WEBSERVER}/api/v1/game-match/public/stats?teamId=${teamId}&reason=${reason}`, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
    }
  });
  console.log(response)
  const logs = await response.json();
  return logs;  
}