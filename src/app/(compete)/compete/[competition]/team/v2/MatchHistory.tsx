"use client";

import React from "react";
import useSWR from "swr";
import { ArrowRightIcon, BanIcon, CitrusIcon } from "lucide-react";
import { getAllSubmissionsByTeam, searchGameMatches } from "@/api/bytefight";
import { GameMatchDto, SearchGameMatchesMatchStatus } from "@/api/model";
import { Button, Input, ArrowNav, LoadingBlock, ErrorBlock } from "@/components";
import {
  DEFAULT_MATCH_HISTORY_FILTERS,
  MatchHistoryFilters,
  MatchHistoryFilterValues,
} from "./MatchHistoryFilters";
import { CompetePageCard } from "../../components/CompetePageCard";
import { useCompetition } from "../../components/CompetitionProvider";
import { MatchHistoryRow } from "./MatchHistoryRow";
import "./MatchHistory.css";


const PAGE_SIZE = 20;

interface MatchHistoryProps {
  teamUuid: string;
  isMyTeam: boolean;
}
export function MatchHistory({ teamUuid, isMyTeam }: MatchHistoryProps) {
  const { competition } = useCompetition();
  const competitionSlug = competition.slug;
  const tableContainerRef = React.useRef<HTMLDivElement>(null);
  // to keep height of the left card consistent during loading/error states
  const [tablePreviousHeight, setTablePreviousHeight] =
    React.useState<number>(0);

  const [pageIndex, setPageIndex] = React.useState<number>(0);

  // first actually modifies the swr key, second is just to store input value.
  // theres prob a better way to do this, but rn we just update filterOtherTeam only when
  // the -> button is clicked, which actually triggers the refetch. this prevents spam reqs when typing
  const [filterOtherTeam, setFilterOtherTeam] = React.useState<string>("");
  const [_filterOtherTeamInputValue, _setFilterOtherTeamInputValue] =
    React.useState<string>("");

  const [filterMap, setFilterMap] = React.useState<string>("");
  // the filters in the popup
  const [filters, setFilters] = React.useState<MatchHistoryFilterValues>(
    DEFAULT_MATCH_HISTORY_FILTERS,
  );
  const {
    matchType: filterMatchType,
    matchStatus: filterMatchStatus,
    submissionUuid: filterSubmissionUuid,
    initiator: filterInitiator,
  } = filters;

  const { data: teamSubmissions } = useSWR(
    isMyTeam ? `matchHistorySubmissions-${teamUuid}` : null,
    () => getAllSubmissionsByTeam(teamUuid),
  );
  const sortedTeamSubmissions = React.useMemo(() => {
    // return [...(teamSubmissions ?? [])].sort((a, b) =>
    //   a.name.localeCompare(b.name),
    // );
    // keep backend order (already sorted by time)
    return teamSubmissions ?? [];
  }, [teamSubmissions]);

  const swrKey = `matchHistory-${teamUuid}-${filterOtherTeam}-${filterMap}-${filterMatchType}-${filterMatchStatus}-${filterSubmissionUuid}-${filterInitiator}-p${pageIndex}`;

  const {
    data: matchData,
    isLoading,
    error,
  } = useSWR(swrKey, () => {
    const resolvedMatchReason =
      filterMatchType === "all" ? undefined : filterMatchType;
    let resolvedMatchStatus: SearchGameMatchesMatchStatus | undefined;
    let resolvedTeamWin: string | undefined;
    switch (filterMatchStatus) {
      case "draw":
      case "waiting":
      case "failed":
      case "submission_valid":
      case "submission_invalid":
        resolvedMatchStatus = filterMatchStatus;
        break;
      case "running":
        resolvedMatchStatus = "in_progress";
        break;
      case "resched":
        resolvedMatchStatus = "scheduling";
        break;
      case "won":
        resolvedTeamWin = "win";
        break;
      case "lose":
        resolvedTeamWin = "lose";
        break;
      default:
        break;
    }
    const resolvedSubmissionUuid =
      filterSubmissionUuid === "all" ? undefined : filterSubmissionUuid;
    const resolvedInitiatingTeamUuid =
      filterInitiator === "initiated_by_team" ? teamUuid : undefined;
    const resolvedNotInitiatingTeamUuid =
      filterInitiator === "not_initiated_by_team" ? teamUuid : undefined;
    const resolvedOpponentTeamName =
      filterOtherTeam.trim() === "" ? undefined : filterOtherTeam.trim();

    return searchGameMatches({
      competitionSlug,
      teamUuid,
      opponentTeamName: resolvedOpponentTeamName,
      teamWin: resolvedTeamWin,
      page: pageIndex,
      size: PAGE_SIZE,
      matchReason: resolvedMatchReason,
      matchStatus: resolvedMatchStatus,
      submissionUuid: resolvedSubmissionUuid,
      initiatingTeamUuid: resolvedInitiatingTeamUuid,
      notInitiatingTeamUuid: resolvedNotInitiatingTeamUuid,
    });
  });
  React.useEffect(() => {
    if (tableContainerRef.current) {
      setTablePreviousHeight(tableContainerRef.current.clientHeight);
    }
  }, [matchData]);

  function handleClearFilters(): void {
    if (
      !filterOtherTeam &&
      (!filterMatchType || filterMatchType === "all") &&
      !filterMap &&
      (!filterMatchStatus || filterMatchStatus === "all") &&
      (!filterSubmissionUuid || filterSubmissionUuid === "all") &&
      (!filterInitiator || filterInitiator === "all")
    ) {
      // alr cleared
      return;
    }

    setFilterOtherTeam("");
    _setFilterOtherTeamInputValue("");
    setFilterMap("");
    setFilters(DEFAULT_MATCH_HISTORY_FILTERS);
    setPageIndex(0);
  }

  return (
    <CompetePageCard header="Match History">
      <div className="flex items-center gap-1.5">
        <Input
          placeholder="Opponent..."
          className="min-w-32 text-xs"
          value={_filterOtherTeamInputValue}
          onChange={(e) => _setFilterOtherTeamInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setPageIndex(0); // reset to first page on filter change
              setFilterOtherTeam(_filterOtherTeamInputValue.trim());
            }
          }}
        />

        <Button
          size="icon"
          className="flex-shrink-0"
          onClick={() => {
            setPageIndex(0); // reset to first page on filter change
            setFilterOtherTeam(_filterOtherTeamInputValue.trim());
          }}
        >
          <ArrowRightIcon />
        </Button>

        <MatchHistoryFilters
          filters={filters}
          onFiltersChange={(changed) => {
            setPageIndex(0); // reset to first page on filter change
            setFilters((prev) => ({ ...prev, ...changed }));
          }}
          submissions={isMyTeam ? sortedTeamSubmissions : undefined}
        />

        <Button
          variant="outline"
          size="icon"
          className="flex-shrink-0"
          tooltip="Clear filters"
          aria-label="Clear filters"
          onClick={handleClearFilters}
        >
          <BanIcon />
        </Button>
      </div>

      <hr className="my-3" />

      {isLoading ? (
        <LoadingBlock
          text="Loading Matches..."
          outerStyle={{ minHeight: tablePreviousHeight }}
        />
      ) : error ? (
        <ErrorBlock style={{ minHeight: tablePreviousHeight }}>
          Failed to Load Matches!
        </ErrorBlock>
      ) : (
        /* else */ <div
          ref={tableContainerRef}
          className="w-full overflow-x-auto"
        >
          {matchData?.content && matchData.content.length > 0 ? (
            <table className="match-history-table">
              <tbody>
                {matchData.content.map((match: GameMatchDto) => (
                  <MatchHistoryRow
                    key={match.uuid}
                    match={match}
                    thisTeamUuid={teamUuid}
                    isMyTeam={isMyTeam}
                  />
                ))}
              </tbody>
            </table>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 py-4">
              <CitrusIcon className="text-4xl mx-auto text-primary" />
              <p className="text-muted-foreground text-center">
                No matches found with current filters.
              </p>
              <Button variant="link" onClick={handleClearFilters}>
                Clear filters
              </Button>
            </div>
          )}
        </div>
      )}

      <hr className="my-3" />

      <ArrowNav
        allowJump
        disableLeft={isLoading}
        disableRight={isLoading}
        disableInput={isLoading}
        index={pageIndex}
        setIndex={setPageIndex}
        pages={matchData?.page?.totalPages ?? 0}
      />
    </CompetePageCard>
  );
}


