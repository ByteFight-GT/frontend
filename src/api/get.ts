const WEBSERVER = process.env.NEXT_PUBLIC_WEBSERVER_URL;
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

export async function getTeam(jwt: string) {
  const cacheKey = 'team';
  if (typeof window !== 'undefined') {    
    const cached = sessionStorage.getItem(cacheKey);    
    if (cached) {
      console.log("CACHED TEAM", cached);
      return JSON.parse(cached);
    }
  }
  const response = await fetch(`${WEBSERVER}/api/v1/team/my-team`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${jwt}`
    }
  });
  const team = await response.json();
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(cacheKey, JSON.stringify(team));
  }
  return team;
}

export async function getGlickoHistory(teamId: string, jwt:string) {
  const cacheKey = 'glicko-history';
  if (typeof window !== 'undefined') {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      console.log("CACHED GLICKO HISTORY", cached);
      return JSON.parse(cached);
    }
  }
    const response = await fetch(`${WEBSERVER}/api/v1/team/glicko-history?teamId=${teamId}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${jwt}`
    }
    }
  );
  const history = await response.json();
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(cacheKey, JSON.stringify(history));
  }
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

export async function getMyLogsPage(jwt:string, page: number) {
  const cacheKey = 'my-logs' + page;
  if (typeof window !== 'undefined') {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      console.log("CACHED MY LOGS", cached);
      return JSON.parse(cached);
    }
  }
  const data = await fetch(`${WEBSERVER}/api/v1/game-match/my-logs/paginated?page=${page}&size=${10}`,{
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${jwt}`
    }
  });
  const logs = await data.json()
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(cacheKey, JSON.stringify(logs));
  }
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