"use client";

import React from "react";
import {
  ArrowRightIcon,
  BanIcon,
  CitrusIcon,
  ClockIcon,
  XIcon,
} from "lucide-react";

import "./MatchHistory.css";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ArrowNav from "@/components/ui/arrow_nav";
import LinkedTeamName from "@/components/linked-team-name";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SquareLoader } from "react-spinners";

import { MATCH_TYPES, MAPS, MatchType_t, Map_t } from "../types";
import { statusColors, timeAgo } from "../../../util/util";
import { TeamPageCard } from "./Card";

import useSWR from "swr";
import { searchGameMatches } from "@/api/bytefight";
import { GameMatchDto } from "@/api/model";

const PAGE_SIZE = 20;
function getSearchedLogsPage(
  page: number,
  teamUuid: string,
  filterOtherTeam: string,
  filterMatchType: MatchType_t,
  filterMap: Map_t | ""
) {
  const searchParams = new URLSearchParams();
  if (filterOtherTeam) {
    searchParams.append("teamSearchParam", filterOtherTeam);
  }
  if (filterMatchType && filterMatchType !== "ALL") {
    searchParams.append("reason", filterMatchType);
  }
  if (filterMap) {
    searchParams.append("map", filterMap);
  }

  return searchGameMatches({
    page: page,
    size: PAGE_SIZE,
    teamUuid: teamUuid,
    teamSearchParam: filterOtherTeam || undefined,
    reason: filterMatchType === "ALL" ? undefined : filterMatchType,
    map: filterMap || undefined,
  });
}

export function MatchHistory({ teamUuid }: { teamUuid: string }) {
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
    React.useState<MatchType_t>("ALL");
  const [filterMap, setFilterMap] = React.useState<Map_t | "">("");

  const computeSwrKey = React.useCallback(() => {
    return `matchHistory-${teamUuid}-${filterOtherTeam}-${filterMap}-${filterMatchType}-p${pageIndex}`;
  }, [teamUuid, filterOtherTeam, filterMap, filterMatchType, pageIndex]);

  const [swrKey, setSwrKey] = React.useState<string>(computeSwrKey());
  React.useEffect(
    () => setSwrKey(computeSwrKey()),
    [filterMatchType, filterMap, filterOtherTeam, teamUuid, computeSwrKey]
  );

  const {
    data: matchData,
    isLoading,
    error,
  } = useSWR(swrKey, () =>
    getSearchedLogsPage(
      pageIndex,
      teamUuid,
      filterOtherTeam,
      filterMatchType,
      filterMap
    )
  );
  React.useEffect(() => {
    setTotalPages((prev) => matchData?.page?.totalPages ?? prev);
    if (tableContainerRef.current) {
      setTablePreviousHeight(tableContainerRef.current.clientHeight);
    }
  }, [matchData]);

  function handleClearFilters(): void {
    if (
      !filterOtherTeam &&
      (!filterMatchType || filterMatchType === "ALL") &&
      !filterMap
    ) {
      // alr cleared
      return;
    }

    setFilterOtherTeam("");
    _setFilterOtherTeamInputValue("");
    setFilterMatchType("ALL");
    setFilterMap("");
  }

  return (
    <TeamPageCard title="Match History">
      <div className="flex xl:flex-row flex-col items-center gap-2">
        <div className="xl:flex-1 xl:w-fit w-full flex-grow flex items-center gap-2">
          <Input
            placeholder="Opponent..."
            value={_filterOtherTeamInputValue}
            onChange={(e) => _setFilterOtherTeamInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setPageIndex(0); // reset to first page on filter change
                setFilterOtherTeam(_filterOtherTeamInputValue);
              }
            }}
          />

          <div>
            {" "}
            {/* no div here = button shrinks. idfk lol */}
            <Button
              variant="default"
              size="iconsm"
              onClick={() => {
                setPageIndex(0); // reset to first page on filter change
                setFilterOtherTeam(_filterOtherTeamInputValue);
              }}
            >
              <ArrowRightIcon />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2 xl:w-fit w-full">
          <Select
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
          </Select>

          <Select
            value={filterMatchType}
            onValueChange={(value: MatchType_t) => {
              setPageIndex(0); // reset to first page on filter change
              setFilterMatchType(value);
            }}
          >
            <SelectTrigger className="xl:w-36 overflow-x-hidden text-ellipsis text-nowrap">
              <SelectValue placeholder={filterMatchType || "Type..."} />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(MATCH_TYPES).map(([key, value]) => (
                <SelectItem key={key} value={key}>
                  {value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div>
            {" "}
            {/* no div here = button shrinks. idfk lol */}
            <Button
              variant="outline"
              size="iconsm"
              onClick={handleClearFilters}
            >
              <BanIcon />
            </Button>
          </div>
        </div>
      </div>

      <hr className="my-3" />

      {isLoading ? (
        <div
          className="flex flex-col justify-center gap-2 py-4"
          style={{ minHeight: tablePreviousHeight }}
        >
          <SquareLoader
            loading={true}
            className="mx-auto"
            color="hsl(var(--primary))"
          />
          <p className="text-muted-foreground text-center">
            Loading Matches...
          </p>
        </div>
      ) : error ? (
        <div
          className="flex flex-col justify-center py-8"
          style={{ minHeight: tablePreviousHeight }}
        >
          <XIcon className="text-4xl mx-auto text-destructive" />
          <p className="text-secondary-foreground text-center">
            Failed to Load Matches!
          </p>
          <p className="text-sm text-muted-foreground text-center">
            Maybe refresh?
          </p>
        </div>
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

export interface MatchHistoryProps {
  match: GameMatchDto;
  thisTeamUuid: string;
  ourTeamUuid?: string;
}
export function MatchHistoryCard({ match, thisTeamUuid }: MatchHistoryProps) {
  const opponentTeamName =
    match.teamOneUuid === thisTeamUuid ? match.teamTwoName : match.teamOneName;
  const opponentTeamUuid =
    match.teamOneUuid === thisTeamUuid ? match.teamTwoUuid : match.teamOneUuid;
  let thisTeamResult;
  switch (match.status) {
    case "DRAW":
      thisTeamResult = "DRAW";
      break;
    case "WAITING":
      thisTeamResult = "WAITING";
      break;

    // using doubleeq for these two cuz for some reason thisTeamUuid is `object`??
    // ^ it originates from page.tsx for /team/[...uuid] but im too scared to cast in case it stringifies `undefined` lol.
    case "TEAM_ONE_WIN":
      thisTeamResult = match.teamOneUuid == thisTeamUuid ? "WON" : "LOST";
      break;
    case "TEAM_TWO_WIN":
      thisTeamResult = match.teamTwoUuid == thisTeamUuid ? "WON" : "LOST";
      break;

    default:
      thisTeamResult = "UNKNOWN";
  }

  const playerOrder = match.teamOneUuid === thisTeamUuid ? "GREEN" : "BLUE";
  const replayLink = `/match_3600/${match.uuid}?playerOrder=${playerOrder}&matchStatus=${thisTeamResult}&teamOne=${match.teamOneName}&teamTwo=${match.teamTwoName}`;

  return (
    <tr
      onClick={() => {
        window.open(replayLink, "_blank");
      }}
    >
      <td
        onClick={(e) => e.stopPropagation()}
        className="text-nowrap text-ellipsis overflow-hidden"
      >
        <LinkedTeamName
          teamName={opponentTeamName}
          teamUuid={opponentTeamUuid}
        />
      </td>

      <td>
        <div
          className="match-history-card-statustext"
          style={
            {
              "--color":
                statusColors.get(thisTeamResult) || "var(--muted-foreground)",
            } as React.CSSProperties
          }
        >
          {thisTeamResult}
        </div>
      </td>

      <td className="match-history-card-info">{match.reason}</td>
      <td className="match-history-card-info">{match.map}</td>

      <td
        title={
          match.status !== "WAITING"
            ? new Date(match.processedAt).toLocaleString()
            : "Processing..."
        }
        className="match-history-card-info"
      >
        {match.status !== "WAITING" ? (
          timeAgo(new Date(match.processedAt))
        ) : (
          <ClockIcon className="mx-auto opacity-50" />
        )}
      </td>
    </tr>
  );
}
