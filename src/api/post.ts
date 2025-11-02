"use server";

import apiFetch from "./apiFetch";
import { ApiError } from "@/app/types/api-error";

const WEBSERVER = process.env.NEXT_PUBLIC_WEBSERVER_URL;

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