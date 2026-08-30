import type { PagedModelGameMatchDto } from "@/api/model/pagedModelGameMatchDto";
import type { SearchGameMatchesParams } from "@/api/model/searchGameMatchesParams";
import { orvalServerMutator } from "@/api/orvalServerMutator";

export type GameOutcomeReasonFilterOption = {
  code: string;
  displayLabel: string;
};

export type GameMatchFilterOptions = {
  mapCodes: string[];
  outcomeReasons: GameOutcomeReasonFilterOption[];
  hasOtherOutcomeReasons: boolean;
};

export type SearchGameMatchesWithOutcomeFiltersParams =
  SearchGameMatchesParams & {
    mapCode?: string;
    outcomeReasonCode?: string;
    unregisteredOutcomeReason?: boolean;
  };

function toSearchString(params: Record<string, unknown>): string {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      search.append(key, value === null ? "null" : value.toString());
    }
  });
  return search.toString();
}

export function getGameMatchFilterOptionsUrl(competitionSlug: string): string {
  return `/api/v1/public/game-match/filter-options?${toSearchString({ competitionSlug })}`;
}

export async function getGameMatchFilterOptions(
  competitionSlug: string,
): Promise<GameMatchFilterOptions> {
  return orvalServerMutator<GameMatchFilterOptions>(
    getGameMatchFilterOptionsUrl(competitionSlug),
    { method: "GET" },
  );
}

export async function searchGameMatchesWithOutcomeFilters(
  params: SearchGameMatchesWithOutcomeFiltersParams,
): Promise<PagedModelGameMatchDto> {
  const query = toSearchString(params);
  const url = query
    ? `/api/v1/public/game-match?${query}`
    : "/api/v1/public/game-match";
  return orvalServerMutator<PagedModelGameMatchDto>(url, { method: "GET" });
}
