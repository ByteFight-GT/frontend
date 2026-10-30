import { orvalServerMutator } from "@/api/orvalServerMutator";

export interface FindTeamProfile {
  playerUuid: string;
  username: string;
  fullName?: string | null;
  description?: string | null;
  major?: string | null;
  school?: string | null;
  graduationYear?: number | null;
}

export interface SuggestedFindTeamProfile {
  profile: FindTeamProfile;
  matchingFields: string[];
}

export interface ProfilePage<T> {
  content: T[];
  number: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface FindTeamProfileRequest {
  description?: string;
  major?: string;
  school?: string;
  graduationYear?: number;
}

export interface SearchProfilesParams {
  query?: string;
  major?: string;
  school?: string;
  graduationYear?: number;
  page: number;
  size: number;
}

export async function searchProfiles(
  params: SearchProfilesParams,
  options?: RequestInit,
): Promise<ProfilePage<FindTeamProfile>> {
  const searchParams = new URLSearchParams();
  if (params.query) searchParams.set("query", params.query);
  if (params.major) searchParams.set("major", params.major);
  if (params.school) searchParams.set("school", params.school);
  if (params.graduationYear !== undefined) {
    searchParams.set("graduationYear", String(params.graduationYear));
  }
  searchParams.set("page", String(params.page));
  searchParams.set("size", String(params.size));

  return orvalServerMutator<ProfilePage<FindTeamProfile>>(
    `/api/v1/public/profile?${searchParams.toString()}`,
    { ...options, method: "GET" },
  );
}

export async function getMyFindTeamProfile(
  options?: RequestInit,
): Promise<FindTeamProfile> {
  return orvalServerMutator<FindTeamProfile>("/api/v1/profile/me", {
    ...options,
    method: "GET",
  });
}

export async function saveMyFindTeamProfile(
  request: FindTeamProfileRequest,
  isExistingProfile: boolean,
  options?: RequestInit,
): Promise<FindTeamProfile> {
  return orvalServerMutator<FindTeamProfile>("/api/v1/profile/me", {
    ...options,
    method: isExistingProfile ? "PUT" : "POST",
    headers: { "Content-Type": "application/json", ...options?.headers },
    body: JSON.stringify(request),
  });
}

export async function deleteMyFindTeamProfile(
  options?: RequestInit,
): Promise<void> {
  return orvalServerMutator<void>("/api/v1/profile/me", {
    ...options,
    method: "DELETE",
  });
}

export async function getSuggestedFindTeamProfiles(
  page: number,
  size: number,
  options?: RequestInit,
): Promise<ProfilePage<SuggestedFindTeamProfile>> {
  const searchParams = new URLSearchParams({
    page: String(page),
    size: String(size),
  });
  return orvalServerMutator<ProfilePage<SuggestedFindTeamProfile>>(
    `/api/v1/profile/me/suggestions?${searchParams.toString()}`,
    { ...options, method: "GET" },
  );
}
