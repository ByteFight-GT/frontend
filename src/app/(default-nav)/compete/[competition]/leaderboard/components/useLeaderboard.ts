"use client";

import React from "react";
import useSWR from "swr";

import {
  getLadderLeaderboardByCompetition,
  getLadderLeaderboardPage,
} from "@/api/bytefight";
import { useCompetition } from "../../components/CompetitionProvider";
import { filterLeaderboardByTeamName } from "./leaderboardSearch";

export function useLeaderboard(ladderSlug: string, searchTeamName: string) {
  const competition = useCompetition();
  const paginated = competition.leaderboardPagination === true;
  const [page, setPage] = React.useState(0);
  const [appliedSearch, setAppliedSearch] = React.useState(searchTeamName);

  if (searchTeamName !== appliedSearch) {
    setAppliedSearch(searchTeamName);
    setPage(0);
  }
  const requestPage = searchTeamName === appliedSearch ? page : 0;

  const full = useSWR(
    !paginated && competition.slug && ladderSlug
      ? ["leaderboard", competition.slug, ladderSlug]
      : null,
    ([, competitionSlug, ladder]) =>
      getLadderLeaderboardByCompetition(competitionSlug, ladder),
  );

  const paged = useSWR(
    paginated && competition.slug && ladderSlug
      ? [
          "leaderboard-page",
          competition.slug,
          ladderSlug,
          requestPage,
          searchTeamName.trim(),
        ]
      : null,
    ([, competitionSlug, ladder, pageIndex, search]) =>
      getLadderLeaderboardPage(competitionSlug, ladder, {
        page: pageIndex,
        search,
      }),
    { keepPreviousData: true },
  );

  const active = paginated ? paged : full;
  const rows = React.useMemo(() => {
    if (!paginated) {
      if (!full.data) {
        return null;
      }
      return filterLeaderboardByTeamName(full.data, searchTeamName);
    }
    if (!paged.data) {
      return null;
    }
    return paged.data.content ?? [];
  }, [full.data, paged.data, paginated, searchTeamName]);

  return {
    rows,
    error: active.error,
    isValidating: active.isValidating,
    paginated,
    page: requestPage,
    setPage,
    totalPages: paginated ? (paged.data?.page?.totalPages ?? 0) : 0,
  };
}
