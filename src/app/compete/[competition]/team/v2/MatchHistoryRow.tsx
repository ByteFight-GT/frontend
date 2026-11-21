"use client";

import React from "react";
import Link from "next/link";
import { ClockIcon } from "lucide-react";
import { MATCH_STATUS_COLORS, timeAgo } from "@/app/util/util";
import { GameMatchDto, GameMatchDtoReason } from "@/api/model";
import "./MatchHistory.css";
import { TeamName } from "@/components";


export interface MatchHistoryCardProps {
  match: GameMatchDto;
  thisTeamUuid: string;
  ourTeamUuid?: string;
  isMyTeam: boolean;
}
export function MatchHistoryRow({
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

  let replayLink = `/match/${match.uuid}`;
  if (match.reason === GameMatchDtoReason.validation) {
    replayLink += "?validation=true"; // tells /match to shows validation logs instead
  }

  // display all matches for logged-in team
  // display all except validation matches publicly
  const shouldDisplayReplay = (match.reason != GameMatchDtoReason.validation) || isMyTeam;

  return (
    <tr className="relative">
      <td className="overflow-x-hidden max-w-48">
        <TeamName
          className="text-sm truncate relative z-10"
          competitionSlug={match.competitionSlug}
          asLink={true}
          showTeamTypeBadge={false}
          teamName={opponentTeamName}
          teamUuid={opponentTeamUuid}
        />
      </td>

      <td className="max-w-32">
        <div
          className="match-history-card-statustext"
          style={
            {
              "--color": MATCH_STATUS_COLORS[thisTeamResult],
            } as React.CSSProperties
          }
        >
          {shouldDisplayReplay ? (
            // stretched link: the ::after overlay makes the whole <tr> clickable
            <Link
              href={replayLink}
              target="_blank"
              className="after:absolute after:inset-0"
            >
              {thisTeamResult}
            </Link>
          ) : (
            thisTeamResult
          )}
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
    </tr>
  );
}