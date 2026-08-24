"use client";

import React from "react";
import {
  ArrowRightIcon,
  BanIcon,
  CitrusIcon,
  ClockIcon,
  ExternalLink,
  SlidersHorizontalIcon,
} from "lucide-react";

import "./MatchHistory.css";
import {
  Button,
  Input,
  ArrowNav,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  LoadingBlock,
  ErrorBlock,
  TeamName,
} from "@/components";

import { MATCH_TYPES, MatchType_t } from "../types";
import { MATCH_STATUS_COLORS, timeAgo } from "@/app/util/util";
import { TeamPageCard } from "./Card";

import useSWR from "swr";
import { getAllSubmissionsByTeam } from "@/api/bytefight";
import {
  getGameMatchFilterOptions,
  searchGameMatchesWithOutcomeFilters,
} from "@/api/gameMatchFilters";
import {
  GameMatchDto,
  GameMatchDtoReason,
  SearchGameMatchesMatchStatus,
  SubmissionDto,
} from "@/api/model";
import { useCompetition } from "../../components/CompetitionProvider";
// const matchTypeToReasonMap: Record<
//   MatchType_t,
//   GameMatchDtoReason | undefined
// > = {
//   ALL: undefined, // undefined for "ALL"
//   LADDER: "matchmaking",
//   TOURNAMENT: "tournament",
//   VALIDATION: "validation",
//   SCRIMMAGE: "scrimmage",
// };

// function getSearchGameMatchesReason(
//   filterMatchType: MatchType_t,
// ): GameMatchDtoReason | undefined {
//   return matchTypeToReasonMap[filterMatchType];
// }

const PAGE_SIZE = 20;
const ALL_FILTER_VALUE = "__all_filters__";
const OTHER_OUTCOME_REASON_VALUE = "__other_outcome_reason__";
const MAP_VALUE_PREFIX = "map:";
const OUTCOME_REASON_VALUE_PREFIX = "outcome-reason:";
type MatchStatusFilter_t =
  | "all"
  | "draw"
  | "waiting"
  | "failed"
  | "running"
  | "resched"
  | "submission_valid"
  | "submission_invalid"
  | "won"
  | "lose";
type InitiatorFilter_t = "all" | "initiated_by_team" | "not_initiated_by_team";

const MATCH_STATUS_FILTER_OPTIONS: ReadonlyArray<{
  value: MatchStatusFilter_t;
  label: string;
}> = [
  { value: "all", label: "Any Status" },
  { value: "draw", label: "Draw" },
  { value: "waiting", label: "Waiting" },
  { value: "failed", label: "Failed" },
  { value: "running", label: "Running" },
  { value: "resched", label: "Resched" },
  { value: "submission_valid", label: "submission_valid" },
  { value: "submission_invalid", label: "submission_invalid" },
  { value: "won", label: "Won" },
  { value: "lose", label: "Lose" },
];

interface MatchHistoryProps {
  teamUuid: string;
  isMyTeam: boolean;
}
export function MatchHistory({ teamUuid, isMyTeam }: MatchHistoryProps) {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const tableContainerRef = React.useRef<HTMLDivElement>(null);
  // to keep height of the left card consistent during loading/error states
  const [tablePreviousHeight, setTablePreviousHeight] =
    React.useState<number>(0);

  const [pageIndex, setPageIndex] = React.useState<number>(0);
  const [totalPages, setTotalPages] = React.useState<number>(0);

  // first actually modifies the swr key, second is just to store input value.
  // theres prob a better way to do this, but rn we just update filterOtherTeam only when
  // the -> button is clicked, which actually triggers the refetch. this prevents spam reqs when typing
  const [filterOtherTeam, setFilterOtherTeam] = React.useState<string>("");
  const [_filterOtherTeamInputValue, _setFilterOtherTeamInputValue] =
    React.useState<string>("");

  const [filterMatchType, setFilterMatchType] =
    React.useState<MatchType_t>("all");
  const [filterMap, setFilterMap] = React.useState<string>("");
  const [filterMatchStatus, setFilterMatchStatus] =
    React.useState<MatchStatusFilter_t>("all");
  const [filterSubmissionUuid, setFilterSubmissionUuid] =
    React.useState<string>("all");
  const [filterInitiator, setFilterInitiator] =
    React.useState<InitiatorFilter_t>("all");
  const [filterOutcomeReasonCode, setFilterOutcomeReasonCode] =
    React.useState<string>("");
  const [filterUnregisteredOutcomeReason, setFilterUnregisteredOutcomeReason] =
    React.useState<boolean>(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = React.useState(false);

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

  const { data: gameMatchFilterOptions, error: gameMatchFilterOptionsError } =
    useSWR(`matchHistoryFilterOptions-${competitionSlug}`, () =>
      getGameMatchFilterOptions(competitionSlug),
    );

  const computeSwrKey = React.useCallback(() => {
    return `matchHistory-${teamUuid}-${filterOtherTeam}-${filterMap}-${filterMatchType}-${filterMatchStatus}-${filterSubmissionUuid}-${filterInitiator}-${filterOutcomeReasonCode}-${filterUnregisteredOutcomeReason}-p${pageIndex}`;
  }, [
    teamUuid,
    filterOtherTeam,
    filterMap,
    filterMatchType,
    filterMatchStatus,
    filterSubmissionUuid,
    filterInitiator,
    filterOutcomeReasonCode,
    filterUnregisteredOutcomeReason,
    pageIndex,
  ]);

  const [swrKey, setSwrKey] = React.useState<string>(computeSwrKey());
  React.useEffect(
    () => setSwrKey(computeSwrKey()),
    [
      filterMatchType,
      filterMap,
      filterOtherTeam,
      filterMatchStatus,
      filterSubmissionUuid,
      filterInitiator,
      filterOutcomeReasonCode,
      filterUnregisteredOutcomeReason,
      teamUuid,
      computeSwrKey,
    ],
  );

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

    return searchGameMatchesWithOutcomeFilters({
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
      mapCode: filterMap || undefined,
      outcomeReasonCode: filterOutcomeReasonCode || undefined,
      unregisteredOutcomeReason: filterUnregisteredOutcomeReason || undefined,
    });
  });
  React.useEffect(() => {
    setTotalPages((prev) => matchData?.page?.totalPages ?? prev);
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
      (!filterInitiator || filterInitiator === "all") &&
      !filterOutcomeReasonCode &&
      !filterUnregisteredOutcomeReason
    ) {
      // alr cleared
      return;
    }

    setFilterOtherTeam("");
    _setFilterOtherTeamInputValue("");
    setFilterMatchType("all");
    setFilterMap("");
    setFilterMatchStatus("all");
    setFilterSubmissionUuid("all");
    setFilterInitiator("all");
    setFilterOutcomeReasonCode("");
    setFilterUnregisteredOutcomeReason(false);
    setPageIndex(0);
  }

  const activeFilterCount = [
    filterMap,
    filterMatchType !== "all",
    filterMatchStatus !== "all",
    isMyTeam && filterSubmissionUuid !== "all",
    filterInitiator !== "all",
    filterOutcomeReasonCode,
    filterUnregisteredOutcomeReason,
  ].filter(Boolean).length;
  const outcomeReasonFilterLabel =
    filterMatchStatus === "won"
      ? "Win by"
      : filterMatchStatus === "lose"
        ? "Lose by"
        : "Result reason";

  return (
    <TeamPageCard title="Match History">
      <div className="flex md:flex-row flex-col items-center gap-1.5">
        <div className="md:flex-1 md:w-fit w-full flex-grow flex items-center gap-1.5">
          <Input
            placeholder="Opponent..."
            className="h-8 min-w-[9rem] text-xs"
            value={_filterOtherTeamInputValue}
            onChange={(e) => _setFilterOtherTeamInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setPageIndex(0); // reset to first page on filter change
                setFilterOtherTeam(_filterOtherTeamInputValue.trim());
              }
            }}
          />

          <div>
            {" "}
            {/* no div here = button shrinks. idfk lol */}
            <Button
              variant="default"
              size="icon"
              className="h-8 w-8"
              onClick={() => {
                setPageIndex(0); // reset to first page on filter change
                setFilterOtherTeam(_filterOtherTeamInputValue.trim());
              }}
            >
              <ArrowRightIcon />
            </Button>
          </div>
        </div>

        <Button
          variant="outline"
          className="h-8 w-full md:w-auto text-xs"
          onClick={() => setFilterDrawerOpen(true)}
        >
          <SlidersHorizontalIcon className="h-4 w-4" />
          Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
        </Button>
      </div>

      <Dialog open={filterDrawerOpen} onOpenChange={setFilterDrawerOpen}>
        <DialogContent className="left-auto right-0 top-0 h-dvh max-h-none w-full max-w-sm translate-x-0 translate-y-0 gap-0 overflow-y-auto rounded-none p-5">
          <DialogHeader>
            <DialogTitle>Match filters</DialogTitle>
            <DialogDescription>
              Narrow this team&apos;s match history without crowding the table.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-5 py-5">
            <label className="grid gap-2 text-sm font-medium">
              Match type
              <Select
                value={filterMatchType}
                onValueChange={(value: MatchType_t) => {
                  setPageIndex(0);
                  setFilterMatchType(value);
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Any match type" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(MATCH_TYPES).map(([key]) => (
                    <SelectItem key={key} value={key}>
                      {key}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>

            <label className="grid gap-2 text-sm font-medium">
              Result
              <Select
                value={filterMatchStatus}
                onValueChange={(value: MatchStatusFilter_t) => {
                  setPageIndex(0);
                  setFilterMatchStatus(value);
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Any result" />
                </SelectTrigger>
                <SelectContent>
                  {MATCH_STATUS_FILTER_OPTIONS.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      {status.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>

            {gameMatchFilterOptions?.mapCodes.length ? (
              <label className="grid gap-2 text-sm font-medium">
                Map
                <Select
                  value={
                    filterMap
                      ? `${MAP_VALUE_PREFIX}${filterMap}`
                      : ALL_FILTER_VALUE
                  }
                  onValueChange={(value) => {
                    setPageIndex(0);
                    setFilterMap(
                      value === ALL_FILTER_VALUE
                        ? ""
                        : value.slice(MAP_VALUE_PREFIX.length),
                    );
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any map" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ALL_FILTER_VALUE}>Any map</SelectItem>
                    {gameMatchFilterOptions.mapCodes.map((mapCode) => (
                      <SelectItem
                        key={mapCode}
                        value={`${MAP_VALUE_PREFIX}${mapCode}`}
                      >
                        {mapCode}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </label>
            ) : null}

            {gameMatchFilterOptions?.outcomeReasons.length ||
            gameMatchFilterOptions?.hasOtherOutcomeReasons ? (
              <label className="grid gap-2 text-sm font-medium">
                {outcomeReasonFilterLabel}
                <Select
                  value={
                    filterUnregisteredOutcomeReason
                      ? OTHER_OUTCOME_REASON_VALUE
                      : filterOutcomeReasonCode
                        ? `${OUTCOME_REASON_VALUE_PREFIX}${filterOutcomeReasonCode}`
                        : ALL_FILTER_VALUE
                  }
                  onValueChange={(value) => {
                    setPageIndex(0);
                    if (value === ALL_FILTER_VALUE) {
                      setFilterOutcomeReasonCode("");
                      setFilterUnregisteredOutcomeReason(false);
                    } else if (value === OTHER_OUTCOME_REASON_VALUE) {
                      setFilterOutcomeReasonCode("");
                      setFilterUnregisteredOutcomeReason(true);
                    } else {
                      setFilterOutcomeReasonCode(
                        value.slice(OUTCOME_REASON_VALUE_PREFIX.length),
                      );
                      setFilterUnregisteredOutcomeReason(false);
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue
                      placeholder={`Any ${outcomeReasonFilterLabel.toLowerCase()}`}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ALL_FILTER_VALUE}>
                      Any {outcomeReasonFilterLabel.toLowerCase()}
                    </SelectItem>
                    {gameMatchFilterOptions.outcomeReasons.map((reason) => (
                      <SelectItem
                        key={reason.code}
                        value={`${OUTCOME_REASON_VALUE_PREFIX}${reason.code}`}
                      >
                        {reason.displayLabel}
                      </SelectItem>
                    ))}
                    {gameMatchFilterOptions.hasOtherOutcomeReasons ? (
                      <SelectItem value={OTHER_OUTCOME_REASON_VALUE}>
                        Other (unregistered)
                      </SelectItem>
                    ) : null}
                  </SelectContent>
                </Select>
              </label>
            ) : null}

            {gameMatchFilterOptionsError ? (
              <p className="text-sm text-muted-foreground">
                Game-specific map and reason filters could not be loaded.
              </p>
            ) : null}

            {isMyTeam && (
              <label className="grid gap-2 text-sm font-medium">
                Submission
                <Select
                  value={filterSubmissionUuid}
                  onValueChange={(value: string) => {
                    setPageIndex(0);
                    setFilterSubmissionUuid(value);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any submission" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All submissions</SelectItem>
                    {sortedTeamSubmissions.map((submission: SubmissionDto) => (
                      <SelectItem key={submission.uuid} value={submission.uuid}>
                        {submission.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </label>
            )}

            <label className="grid gap-2 text-sm font-medium">
              Initiated by
              <Select
                value={filterInitiator}
                onValueChange={(value: InitiatorFilter_t) => {
                  setPageIndex(0);
                  setFilterInitiator(value);
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Either team" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Either team</SelectItem>
                  <SelectItem value="initiated_by_team">This team</SelectItem>
                  <SelectItem value="not_initiated_by_team">
                    Other team
                  </SelectItem>
                </SelectContent>
              </Select>
            </label>
          </div>

          <DialogFooter className="mt-auto gap-2 sm:space-x-0">
            <Button variant="outline" onClick={handleClearFilters}>
              <BanIcon className="h-4 w-4" />
              Clear filters
            </Button>
            <Button onClick={() => setFilterDrawerOpen(false)}>
              Show matches
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
                  <MatchHistoryCard
                    key={match.uuid}
                    match={match}
                    thisTeamUuid={teamUuid}
                    isMyTeam={isMyTeam}
                  />
                ))}
              </tbody>
            </table>
          ) : (
            <div className="flex flex-col justify-center gap-2 py-4">
              <CitrusIcon className="text-4xl mx-auto text-primary" />
              <p className="text-muted-foreground text-center">
                No Matches Found!
              </p>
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
        pages={totalPages}
      />
    </TeamPageCard>
  );
}

export interface MatchHistoryCardProps {
  match: GameMatchDto;
  thisTeamUuid: string;
  ourTeamUuid?: string;
  isMyTeam: boolean;
}
export function MatchHistoryCard({
  match,
  thisTeamUuid,
  isMyTeam,
}: MatchHistoryCardProps) {
  const opponentTeamName =
    match.teamAUuid === thisTeamUuid ? match.teamBName : match.teamAName;
  const opponentTeamUuid =
    match.teamAUuid === thisTeamUuid ? match.teamBUuid : match.teamAUuid;

  const mySubmissionName =
    match.teamAUuid === thisTeamUuid
      ? match.submissionAName
      : match.submissionBName;

  let thisTeamResult: keyof typeof MATCH_STATUS_COLORS;
  switch (match.status) {
    case "draw":
      thisTeamResult = "DRAW";
      break;
    case "waiting":
      thisTeamResult = "WAITING";
      break;

    case "failed":
      thisTeamResult = "FAILED";
      break;

    case "in_progress":
      thisTeamResult = "RUNNING";
      break;

    case "scheduling":
      thisTeamResult = "RESCHED";
      break;

    // using doubleeq for these two cuz for some reason thisTeamUuid is `object`??
    // ^ it originates from page.tsx for /team/[...uuid] but im too scared to cast in case it stringifies `undefined` lol.
    case "team_a_win":
      thisTeamResult = match.teamAUuid == thisTeamUuid ? "WON" : "LOST";
      break;
    case "team_b_win":
      thisTeamResult = match.teamBUuid == thisTeamUuid ? "WON" : "LOST";
      break;
    case "submission_valid":
      thisTeamResult = "WON";
      break;
    case "submission_invalid":
      thisTeamResult = "LOST";
      break;
    default:
      thisTeamResult = "UNKNOWN";
  }

  const replayLink = `/match/${match.uuid}`;

  // display all matches for logged-in team
  // display all except validation matches publicly
  const shouldDisplayReplay =
    match.reason != GameMatchDtoReason.validation || isMyTeam;

  return (
    <tr
      onClick={() => {
        if (shouldDisplayReplay) {
          window.open(replayLink, "_blank");
        }
      }}
    >
      <td className="overflow-x-hidden ellipsis max-w-48">
        <TeamName
          competitionSlug={match.competitionSlug}
          asLink={true}
          showTeamTypeBadge={false}
          teamName={opponentTeamName}
          teamUuid={opponentTeamUuid}
        />
      </td>

      <td className="w-24">
        <div
          className="match-history-card-statustext"
          style={
            {
              "--color": MATCH_STATUS_COLORS[thisTeamResult],
            } as React.CSSProperties
          }
        >
          {thisTeamResult}
        </div>
      </td>

      {isMyTeam && (
        <td className="match-history-card-info">{mySubmissionName || "N/A"}</td>
      )}

      <td className="match-history-card-info">{match.reason}</td>

      <td
        title={
          match.status !== "waiting"
            ? new Date(match.scheduledAt).toLocaleString()
            : "Processing..."
        }
        className="match-history-card-info"
      >
        {match.status !== "waiting" ? (
          timeAgo(new Date(match.scheduledAt))
        ) : (
          <ClockIcon className="mx-auto opacity-50" />
        )}
      </td>

      {shouldDisplayReplay && (
        <td
          onClick={(e) => e.stopPropagation()}
          className="match-history-card-info"
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              window.open(replayLink, "_blank");
            }}
            className="h-6 w-6 p-0 opacity-70 hover:opacity-100"
            title="Open replay in new tab"
          >
            <ExternalLink />
          </Button>
        </td>
      )}
    </tr>
  );
}
