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

export async function postDeleteSubmission(jwt: string, submissionId: number) {  
  const response = await fetch(`${WEBSERVER}/api/v1/submission?submissionId=${submissionId.toString()}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    }
  });
  
  if (!response.ok) {
    console.log(response)
    throw new Error(`Failed to delete submission`)
  }

  return
}

export async function postSetPlayerName(jwt: string, name: string) {
  const response = await fetch(`${WEBSERVER}/api/v1/player/name?name=${name}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    }
  });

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
  const response = await fetch(`${WEBSERVER}/api/v1/team?name=${name}`, {
    method: 'POST', 
    headers: {
      'Authorization': `Bearer ${jwt}`,
    }
    });    
    console.log("RESPONSE IN MEthOD " + response)
    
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

  return response.json();
}

export async function postScrimmage(
  jwt: string, 
  otherTeamId: number,
  num: number, 
  map: string
) {
  const response = await fetch(`${WEBSERVER}/api/v1/scrimmage/create?number=${num}&team2Id=${otherTeamId}&map=${map}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`
    },
  });

  return response.json();
}
