"use client";

import React from "react";

import "./TeamInfoHeader.css";

import { EditTeam } from "./EditTeam";
import { ScrimmageButton } from "./ScrimmageButton";
import { PublicTeamDto, SelfTeamDto } from "@/api/model";
import { SessionInfo } from "@/api/get";
import { ManageSubmissionButton } from "../../competitions/[competition]/components";
import { LeaveTeam } from "./LeaveTeam";

export const TeamInfoHeaderRight = ({
  session,
  isMyTeam,
  teamUuid,
  team,
  onNameUpdate,
  onQuoteUpdate,
}: {
  session: SessionInfo;
  isMyTeam: boolean;
  teamUuid: string;
  team: PublicTeamDto | SelfTeamDto | null;
  onNameUpdate?: (name: string) => void;
  onQuoteUpdate?: (quote: string) => void;
}) => {
  return (
    <div>
      <div className="flex flex-col lg:items-end justify-end gap-2">
        {!team?.isDeleted && <ScrimmageButton isSelf={isMyTeam} teamUuid={teamUuid} /> }
        {isMyTeam &&
          <>
            <ManageSubmissionButton session={session} competition="chicken" team={team as SelfTeamDto} />
            <EditTeam onNameUpdate={onNameUpdate} onQuoteUpdate={onQuoteUpdate} />
            <LeaveTeam team={team as SelfTeamDto} />
          </>
        }
      </div>
    </div>
  );
};
