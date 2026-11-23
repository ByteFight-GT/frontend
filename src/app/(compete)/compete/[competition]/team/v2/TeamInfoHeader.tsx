"use client";

import React from "react";
import { formatDate, formatDateTime, formatPlural } from "@/app/util/util";

import "./TeamInfoHeader.css";
import { PublicTeamDto, SelfTeamDto } from "@/api/model";
import { Trash2Icon } from "lucide-react";
import { SessionInfo } from "@/api/get";
import { EditTeam } from "./EditTeam";
import { ScrimmageButton } from "./ScrimmageButton";
import { ManageSubmissionButton } from "./ManageSubmissionButton";
import { LeaveTeam } from "./LeaveTeam";
import { PII, UserName } from "@/components";
import useSWR from "swr";
import { getAggregateTeamStatsByUuid } from "@/api/bytefight";

interface TeamInfoHeaderProps {
  session: SessionInfo;
  isMyTeam: boolean;
  teamUuid: string;
  myTeam: SelfTeamDto | null;
  team: PublicTeamDto | SelfTeamDto;
}

export const TeamInfoHeader = (props: TeamInfoHeaderProps) => {
  // same swr key as WDLView, so this doesnt send a second request
  const { data: aggregateStats } = useSWR([props.team.uuid], ([uuid]) =>
    getAggregateTeamStatsByUuid(uuid),
  );

  if (props.team.deletionDto.deleted) {
    return (
      <div className="mt-2 inline-flex items-center gap-2 px-2 py-1 rounded-md bg-gray-600 text-foreground text-md font-normal tracking-wide">
        <Trash2Icon size={14} className="inline-block" />
        <span>Team Deleted</span>
      </div>
    );
  }
  return (
    <div className="mb-4">
      {props.team.type != "ta_bot" && (
        <div className="team-info-subheader-item">
          <p>Team Created: </p>
          <p className="font-bold">
            {formatDate(props.team.timestampsDto.createdAt)}
          </p>
        </div>
      )}

      {"joinCode" in props.team && (
        <div className="team-info-subheader-item">
          <p>Join Code: </p>
          <PII className="font-bold">{props.team.joinCode}</PII>
        </div>
      )}

      {props.team.type != "ta_bot" && (
        <div className="team-info-subheader-item">
          <span>
            {formatPlural(props.team.numMembers ?? 0, "Member", "Members")}
            {props.team.displayMembers? ": " : " (hidden)"}
          </span>
          <div className="inline-flex flex-wrap">
            {props.team.members && props.team.members.map((m, idx) => (
              <span key={m.username}>
                {idx > 0 && <>,&nbsp;</>}
                <UserName className="font-bold" username={m.username} isDev={m.dev} />
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="team-info-subheader-item">
        <p>Total Matches: </p>
        <p className="font-bold">{aggregateStats?.matchesPlayed ?? "-"}</p>
      </div>

      <div className="flex flex-wrap flex-col md:flex-row gap-2 mt-4">
        {!props.team?.deletionDto.deleted && (
          <ScrimmageButton myTeam={props.myTeam} team={props.team} />
        )}
        {props.isMyTeam && (
          <>
            <ManageSubmissionButton
              session={props.session}
              team={props.team as SelfTeamDto}
            />
            <EditTeam />
            <LeaveTeam team={props.team as SelfTeamDto} />
          </>
        )}
      </div>
    </div>
  );
};
