"use client";

import React from "react";
import {
  ArrowRightIcon,
  BanIcon,
  CitrusIcon,
  ClockIcon,
  ExternalLink,
} from "lucide-react";

import "./MatchHistory.css";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ArrowNav from "@/components/ui/arrow_nav";
import TeamName from "@/components/team-name";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { MATCH_TYPES, MatchType_t, Map_t } from "../types";
import { MATCH_STATUS_COLORS, timeAgo } from "@/app/util/util";
import { TeamPageCard } from "./Card";

import useSWR from "swr";
import { getAllSubmissionsByTeam, searchGameMatches } from "@/api/bytefight";
import {
  GameMatchDto,
  GameMatchDtoReason,
  SearchGameMatchesMatchStatus,
  SubmissionDto,
} from "@/api/model";
import { LoadingBlock } from "@/components/loading-block";
import { ErrorBlock } from "@/components/error-block";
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
  const [filterMap, setFilterMap] = React.useState<Map_t | "">("");
  const [filterMatchStatus, setFilterMatchStatus] =
    React.useState<MatchStatusFilter_t>("all");
  const [filterSubmissionUuid, setFilterSubmissionUuid] =
    React.useState<string>("all");
  const [filterInitiator, setFilterInitiator] =
    React.useState<InitiatorFilter_t>("all");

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

  const computeSwrKey = React.useCallback(() => {
    return `matchHistory-${teamUuid}-${filterOtherTeam}-${filterMap}-${filterMatchType}-${filterMatchStatus}-${filterSubmissionUuid}-${filterInitiator}-p${pageIndex}`;
  }, [
    teamUuid,
    filterOtherTeam,
    filterMap,
    filterMatchType,
    filterMatchStatus,
    filterSubmissionUuid,
    filterInitiator,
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
      (!filterInitiator || filterInitiator === "all")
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
    setPageIndex(0);
  }

  return (
    <TeamPageCard title="Match History">
      <div className="flex md:flex-row flex-col items-center gap-1.5">
        <div className="md:flex-1 md:w-fit w-full flex-grow flex items-center gap-1.5">
          <Input
            placeholder="Opponent..."
            className="h-8 min-w-[10rem] md:min-w-[12rem] text-xs"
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
              size="iconsm"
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

        <div className="flex items-center gap-1.5 md:w-fit w-full">
          {/* <Select
            value={filterMap}
            onValueChange={(value: Map_t) => {
              setPageIndex(0); // reset to first page on filter change
              setFilterMap(value);
            }}
          >
            <SelectTrigger className="xl:w-36 overflow-x-hidden text-ellipsis text-nowrap">
              <SelectValue placeholder={filterMap || "Map..."} />
            </SelectTrigger>
            <SelectContent>
              {MAPS.map((m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select> */}

          <Select
            value={filterMatchType}
            onValueChange={(value: MatchType_t) => {
              setPageIndex(0); // reset to first page on filter change
              setFilterMatchType(value);
            }}
          >
            <SelectTrigger className="h-8 md:w-28 overflow-x-hidden text-ellipsis text-nowrap text-xs">
              <SelectValue placeholder={filterMatchType || "Type..."} />
            </SelectTrigger>
            <SelectContent className="text-xs">
              {Object.entries(MATCH_TYPES).map(([key, value]) => (
                <SelectItem key={key} value={key} className="text-xs">
                  {key}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filterMatchStatus}
            onValueChange={(value: MatchStatusFilter_t) => {
              setPageIndex(0); // reset to first page on filter change
              setFilterMatchStatus(value);
            }}
          >
            <SelectTrigger className="h-8 md:w-32 overflow-x-hidden text-ellipsis text-nowrap text-xs">
              <SelectValue placeholder="Status..." />
            </SelectTrigger>
            <SelectContent className="text-xs">
              {MATCH_STATUS_FILTER_OPTIONS.map((status) => (
                <SelectItem
                  key={status.value}
                  value={status.value}
                  className="text-xs"
                >
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {isMyTeam && (
            <Select
              value={filterSubmissionUuid}
              onValueChange={(value: string) => {
                setPageIndex(0); // reset to first page on filter change
                setFilterSubmissionUuid(value);
              }}
            >
              <SelectTrigger className="h-8 md:w-32 overflow-x-hidden text-ellipsis text-nowrap text-xs">
                <SelectValue placeholder="Submission..." />
              </SelectTrigger>
              <SelectContent className="text-xs">
                <SelectItem value="all" className="text-xs">
                  All Submissions
                </SelectItem>
                {sortedTeamSubmissions.map((submission: SubmissionDto) => (
                  <SelectItem
                    key={submission.uuid}
                    value={submission.uuid}
                    className="text-xs"
                  >
                    {submission.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          <Select
            value={filterInitiator}
            onValueChange={(value: InitiatorFilter_t) => {
              setPageIndex(0); // reset to first page on filter change
              setFilterInitiator(value);
            }}
          >
            <SelectTrigger className="h-8 md:w-32 overflow-x-hidden text-ellipsis text-nowrap text-xs">
              <SelectValue placeholder="Initiated by..." />
            </SelectTrigger>
            <SelectContent className="text-xs">
              <SelectItem value="all" className="text-xs">
                Any
              </SelectItem>
              <SelectItem value="initiated_by_team" className="text-xs">
                Initiated by
              </SelectItem>
              <SelectItem value="not_initiated_by_team" className="text-xs">
                Not initiated by
              </SelectItem>
            </SelectContent>
          </Select>

          <div>
            {" "}
            {/* no div here = button shrinks. idfk lol */}
            <Button
              variant="outline"
              size="iconsm"
              className="h-8 w-8"
              onClick={handleClearFilters}
            >
              <BanIcon />
            </Button>
          </div>
        </div>
      </div>

      <hr className="my-3" />

      {isLoading ? (
        <LoadingBlock
          text="Loading Matches..."
          outerStyle={{ minHeight: tablePreviousHeight }}
        />
      ) : error ? (
        <ErrorBlock
          text="Failed to Load Matches!"
          outerStyle={{ minHeight: tablePreviousHeight }}
        />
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
  const competition = useCompetition();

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

  const replayLink = `/compete/${competition.slug}/match/${match.uuid}`;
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
            size="iconsm"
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
