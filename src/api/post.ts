import { MatchSubmissionRequest } from "@/interfaces/interfaces";

const WEBSERVER = process.env.NEXT_PUBLIC_WEBSERVER_URL;

export async function postUploadSubmission(jwt: string, file: File, isAutoSet: boolean) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('isAutoSet', isAutoSet.toString());

  const response = await fetch(`${WEBSERVER}/api/v1/submission`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorDetails = await response.json();
    throw new Error(`Failed to upload submission: ${response.status} ${errorDetails.message || 'Unknown error'}`);
  }

  return response.json();
}

export async function postSetCurrentSubmission(jwt: string, submissionId: number) {

  const response = await fetch(`${WEBSERVER}/api/v1/team/set-submission?submissionId=${submissionId.toString()}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to upload submission`)
  }

  return;
}

export async function postSetPlayerName(jwt: string, name: string) {
  const response = await fetch(`${WEBSERVER}/api/v1/player/name?name=${name}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to upload submission`)
  }

  return response.json();

}

export async function postSetTeamName(jwt: string, teamId: number, name: string) {
  const response = await fetch(`${WEBSERVER}/api/v1/team/name?teamId=${teamId}&name=${name}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to upload submission`)
  }

  return response.json();

}

export async function postSetTeamQuote(jwt: string, teamId: number, quote: string) {
  const response = await fetch(`${WEBSERVER}/api/v1/team/quote?teamId=${teamId}&quote=${quote}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to upload submission`)
  }

  return response;
}

export async function postCreateTeam(jwt: string, name: string) {
  console.log(`${WEBSERVER}/api/v1/team?name=Team ${name}`)
  console.log(jwt)
  const response = await fetch(`${WEBSERVER}/api/v1/team?name=Team ${name}`, {
    method: 'POST', 
    headers: {
      'Authorization': `Bearer ${jwt}`,
    }
    });    
  
    if (!response.ok) {
      throw new Error(response.statusText)
    }
    
    return response.json();
}

export async function postLeaveTeam(jwt: string) {
  console.log(`${WEBSERVER}/api/v1/player/leave-team`)
  console.log(jwt)
  const response = await fetch(`${WEBSERVER}/api/v1/player/leave-team`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`,  
  }
});
  if (!response.ok) {
    console.log(response)
    throw new Error(`Failed to leave team`)
  }
  return response;
}

export async function postJoinTeam(jwt: string, teamCode: string) {
  const response = await fetch(`${WEBSERVER}/api/v1/player/join-team?teamCode=${teamCode}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to join team`)
  }

  return response.json();
}

export async function postScrimmage(
  jwt: string, 
  num: number, 
  body: MatchSubmissionRequest
) {
  const formData = new FormData();
  formData.append("team1Id", body.team1Id.toString());
  formData.append("team2Id", body.team2Id.toString());
  formData.append("submission1Id", body.submission1Id.toString());
  formData.append("submission2Id", body.submission2Id.toString());
  formData.append("reason", body.reason);
  formData.append("map", body.map);

  const response = await fetch(`${WEBSERVER}/api/v1/scrimmage/create?number=${num}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`
    },
    body: formData,
  });

  if (!response.ok) {
    const errorDetails = await response.json();
    throw new Error(`Failed to create scrimmage match: ${response.status} ${errorDetails.message || 'Unknown error'}`);
  }

  return response.json();
}
