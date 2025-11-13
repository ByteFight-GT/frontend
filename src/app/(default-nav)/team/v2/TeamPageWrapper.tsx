"use client";

import React, { useState, useEffect } from "react";
import { TeamTitleLine } from "./TeamTitleLine";
import { TeamInfoHeaderLeft } from "./TeamInfoHeaderLeft";
import { TeamInfoHeaderRight } from "./TeamInfoHeaderRight";
import { PublicTeamDto, SelfTeamDto } from "@/api/model";
import { SessionInfo } from "@/api/get";
import useSWR from "swr";
import { getCurrentTeam } from "@/api/bytefight";

interface TeamPageWrapperProps {
  team: PublicTeamDto | SelfTeamDto;
  session: SessionInfo;
  isMyTeam: boolean;
  teamUuid: string;
}

export function TeamPageWrapper({
  team,
  session,
  isMyTeam,
  teamUuid,
}: TeamPageWrapperProps) {
  const [teamName, setTeamName] = useState<string>(team.name);
  const [teamQuote, setTeamQuote] = useState<string>(team.quote);

  // Watch for SWR updates if this is my team
  const { data: updatedTeam } = useSWR(
    isMyTeam ? "/api/v1/team/my-team" : null,
    getCurrentTeam,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    }
  );

  // Sync state when team prop changes
  useEffect(() => {
    setTeamName(team.name);
    setTeamQuote(team.quote);
  }, [team.name, team.quote]);

  // Sync state when SWR data updates (for my team)
  useEffect(() => {
    if (isMyTeam && updatedTeam) {
      if (updatedTeam.name && updatedTeam.name !== teamName) {
        setTeamName(updatedTeam.name);
      }
      if (updatedTeam.quote && updatedTeam.quote !== teamQuote) {
        setTeamQuote(updatedTeam.quote);
      }
    }
  }, [updatedTeam, isMyTeam]);

  // Create a team object with updated name and quote for TeamTitleLine
  const displayTeam = {
    ...team,
    name: teamName,
    quote: teamQuote,
  };

  return (
    <>
      <TeamTitleLine team={displayTeam} />
      <div className="flex justify-between flex-col lg:flex-row lg:gap-8 gap-4">
        <TeamInfoHeaderLeft team={displayTeam} />
        <TeamInfoHeaderRight
          session={session}
          isMyTeam={isMyTeam}
          team={displayTeam}
          teamUuid={teamUuid}
          onNameUpdate={setTeamName}
          onQuoteUpdate={setTeamQuote}
        />
      </div>
    </>
  );
}
