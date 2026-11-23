"use client";

import React from "react";
import useSWR from "swr";
import { CitrusIcon, ClockIcon } from "lucide-react";

import {
  getCompetitionGameMatchQueue,
  getGetCompetitionGameMatchQueueUrl,
} from "@/api/bytefight";
import { Button } from "@/components";
import { LoadingBlock } from "@/components";
import { ErrorBlock } from "@/components";
import {
  formatDateTime,
  getQueueStatusKey,
  MATCH_STATUS_COLORS,
  timeAgo,
} from "@/app/util/util";
import { TeamName } from "@/components";
import type { GameMatchDto } from "@/api/model";
import { useCompetition } from "../../components/CompetitionProvider";
import "../../team/v2/MatchHistory.css";

const PAGE_SIZE = 500;
const REFRESH_INTERVAL_MS = 10_000;

export default function QueueMain() {
  const { competition } = useCompetition();
  const competitionSlug = competition.slug;
  const [lastUpdatedAt, setLastUpdatedAt] = React.useState<Date | null>(null);

  const params = React.useMemo(() => ({ page: 0, size: PAGE_SIZE }), []);
  const swrKey = React.useMemo(
    () => getGetCompetitionGameMatchQueueUrl(competitionSlug, params),
    [competitionSlug, params],
  );

  const { data, error, isLoading, mutate } = useSWR(
    swrKey,
    () => getCompetitionGameMatchQueue(competitionSlug, params),
    {
      refreshInterval: REFRESH_INTERVAL_MS,
      revalidateOnFocus: true,
    },
  );

  React.useEffect(() => {
    if (data) setLastUpdatedAt(new Date());
  }, [data]);

  const allMatches = React.useMemo(() => data?.content ?? [], [data]);
  const renderedMatches = allMatches;

  const totalQueued = data?.page?.totalElements ?? allMatches.length;

  if (error) return <ErrorBlock />;
  if (isLoading && !data) return <LoadingBlock />;

  return (
    <div>
      <h1 className="compete-subpage-header">Match Queue</h1>
      
      <div className="flex max-md:flex-col gap-2 justify-between items-center">
        <div className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="text-foreground font-medium">
            {renderedMatches.length}
          </span>{" "}
          of <span className="text-foreground font-medium">{totalQueued}</span>{" "}
          queued matches
          {totalQueued > PAGE_SIZE ? <> (showing first {PAGE_SIZE})</> : null}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => mutate()}>
            Refresh
          </Button>
          <div className="text-sm text-muted-foreground">
            {lastUpdatedAt ? `Updated ${timeAgo(lastUpdatedAt)} ago` : ""}
          </div>
        </div>
      </div>

      <div className="mt-4 w-full overflow-x-auto">
        {renderedMatches.length === 0 ? (
          <div className="flex flex-col justify-center gap-2 py-4">
            <CitrusIcon className="text-4xl mx-auto text-primary" />
            <p className="text-muted-foreground text-center">
              No queued matches right now.
            </p>
          </div>
        ) : (
          <table className="match-history-table">
            <thead>
              <tr className="match-history-header">
                <th>Team A</th>
                <th>Team B</th>
                <th>Status</th>
                <th>Reason</th>
                <th>Queued</th>
              </tr>
            </thead>
            <tbody>
              {renderedMatches.map((match) => (
                <QueueMatchRow
                  key={match.uuid}
                  match={match}
                  competitionSlug={competitionSlug}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function QueueMatchRow({
  match,
  competitionSlug,
}: {
  match: GameMatchDto;
  competitionSlug: string;
}) {
  const statusKey = getQueueStatusKey(match.status);
  const queuedAt = match.timestampsDto?.createdAt;
  const replayLink = `/match/${match.uuid}`;

  return (
    <tr
      onClick={() => {
        window.open(replayLink, "_blank");
      }}
    >
      <td className="overflow-x-hidden max-w-48">
        <TeamName
          className="truncate"
          competitionSlug={competitionSlug}
          asLink={true}
          showTeamTypeBadge={false}
          teamName={match.teamAName}
          teamUuid={match.teamAUuid}
        />
      </td>

      <td className="overflow-x-hidden max-w-48">
        <TeamName
          className="truncate"
          competitionSlug={competitionSlug}
          asLink={true}
          showTeamTypeBadge={false}
          teamName={match.teamBName}
          teamUuid={match.teamBUuid}
        />
      </td>

      <td className="w-24">
        <div
          className="match-history-card-statustext"
          style={
            {
              "--color": MATCH_STATUS_COLORS[statusKey],
            } as React.CSSProperties
          }
        >
          {statusKey}
        </div>
      </td>

      <td className="match-history-card-info">{match.reason ?? "-"}</td>

      <td
        title={queuedAt ? formatDateTime(queuedAt) : "Queued time unknown"}
        className="match-history-card-info"
      >
        {queuedAt ? (
          timeAgo(new Date(queuedAt))
        ) : (
          <ClockIcon className="mx-auto opacity-50" />
        )}
      </td>
    </tr>
  );
}
