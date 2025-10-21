"use server";

import apiFetch from "./apiFetch";
import { ApiError } from "@/app/types/api-error";

const WEBSERVER = process.env.NEXT_PUBLIC_WEBSERVER_URL;

export async function postUploadSubmission(file: File, isAutoSet: boolean) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('isAutoSet', isAutoSet.toString());

  return await apiFetch(`/api/v1/submission`, {
    method: 'POST',
    body: formData,
  });
}

export async function postSetCurrentSubmission(submissionId: number) {
  return await apiFetch(`/api/v1/team/set-submission?submissionId=${submissionId.toString()}`, {
    method: 'POST',
  });
}

export async function postCreatePlayer(name: string) {
  const params = new URLSearchParams({
    name: name,
  });

  await apiFetch(`/api/v1/player/create?${params}`, {
    method: 'POST',
  })
}

export async function postSetPlayerName(name: string) {
  try {
    const data = await apiFetch(`/api/v1/player/name?name=${name}`, {
      method: 'POST',
    });

    return {
      success: true,
      data: data
    }
  } catch (e) {
    if (e instanceof ApiError) {
      return {
        success: false,
        error: e.problem?.detail,
        fieldErrors: e.problem?.errors
      };
    }
  }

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

export async function postScrimmage(
  otherTeamId: number,
  num: number,
  map: string
) {
  return await apiFetch(`/api/v1/scrimmage/create?number=${num}&team2Id=${otherTeamId}&map=${map}`, {
    method: 'POST',
  });
}
