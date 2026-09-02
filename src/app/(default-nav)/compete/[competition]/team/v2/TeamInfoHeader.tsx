"use client";

import React from "react";
import { formatDateTime, formatPlural } from "@/app/util/util";

import "./TeamInfoHeader.css";
import { PublicTeamDto, SelfTeamDto } from "@/api/model";
import { Trash2Icon } from "lucide-react";
import { SessionInfo } from "@/api/get";
import { EditTeam } from "./EditTeam";
import { ScrimmageButton } from "./ScrimmageButton";
import { ManageSubmissionButton } from "./ManageSubmissionButton";
import { LeaveTeam } from "./LeaveTeam";
import { UserName } from "@/components/UserName/UserName";

interface TeamInfoHeaderProps {
  session: SessionInfo;
  isMyTeam: boolean;
  teamUuid: string;
  team: PublicTeamDto | SelfTeamDto;
  onNameUpdate?: (name: string) => void;
  onQuoteUpdate?: (quote: string) => void;
}

export const TeamInfoHeader = (props: TeamInfoHeaderProps) => {
  if (props.team.deletionDto.deleted) {
    return (
      <div className="mt-2 inline-flex items-center gap-2 px-2 py-1 rounded-md bg-gray-600 text-foreground text-md font-normal tracking-wide">
        <Trash2Icon size={14} className="inline-block" />
        <span>Team Deleted</span>
      </div>
    );
  }
  return (
    <div className="flex-grow">
      {props.team.type != "ta_bot" && (
        <div className="team-info-subheader-item">
          <p>Team Created: </p>
          <p className="font-bold">
            {formatDateTime(props.team.timestampsDto.createdAt)}
          </p>
        </div>
      )}

      {"joinCode" in props.team && (
        <div className="team-info-subheader-item">
          <p>Team Code: </p>
          <p className="font-bold">{props.team.joinCode}</p>
        </div>
      )}

      {props.team.type != "ta_bot" && (
        <div className="team-info-subheader-item">
          <span className="font-bold">
            {formatPlural(props.team.members?.length ?? 0, "Member", "Members")}:
          </span>
          <div className="inline-flex flex-wrap">
            {props.team.members && props.team.members.map((m, idx) => (
              <span key={m.username}>
                {idx > 0 && <>,&nbsp;</>}
                <UserName username={m.username} isDev={m.dev} />
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap flex-col md:flex-row gap-2 mt-4">
        {!props.team?.deletionDto.deleted && (
          <ScrimmageButton isSelf={props.isMyTeam} teamUuid={props.teamUuid} />
        )}
        {props.isMyTeam && (
          <>
            <ManageSubmissionButton
              session={props.session}
              team={props.team as SelfTeamDto}
            />
            <EditTeam
              onNameUpdate={props.onNameUpdate}
              onQuoteUpdate={props.onQuoteUpdate}
            />
            <LeaveTeam team={props.team as SelfTeamDto} />
          </>
        )}
      </div>
    </div>
  );
};
