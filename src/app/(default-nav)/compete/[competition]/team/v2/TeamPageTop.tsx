"use client";

import React, { useState, useEffect } from "react";
import { TeamTitleLine } from "./TeamTitleLine";
import { TeamInfoHeader } from "./TeamInfoHeader";
import { PublicTeamDto, SelfTeamDto } from "@/api/model";
import { SessionInfo } from "@/api/get";
import useSWR from "swr";
import { getMyCompetitionTeam } from "@/api/bytefight";

interface TeamPageTopProps {
  team: PublicTeamDto | SelfTeamDto;
  session: SessionInfo;
  isMyTeam: boolean;
  teamUuid: string;
  competitionSlug: string;
}

export function TeamPageTop({
  team,
  session,
  isMyTeam,
  teamUuid,
  competitionSlug
}: TeamPageTopProps) {
  const [teamName, setTeamName] = useState<string>(team.name);
  const [teamQuote, setTeamQuote] = useState<string>(team.quote);

  // Watch for SWR updates if this is my team
  const { data: updatedTeam, error, isLoading } = useSWR(
    isMyTeam && competitionSlug && teamUuid
      ? [competitionSlug, teamUuid]  // key changes when either value changes
      : null,
    ([slug, uuid]) => getMyCompetitionTeam(slug), // fetcher receives both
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
  }, [updatedTeam, isMyTeam, teamName, teamQuote]);

  // Create a team object with updated name and quote for TeamTitleLine
  const displayTeam = {
    ...team,
    name: teamName,
    quote: teamQuote,
  };

  return (
    <>
      <TeamTitleLine team={displayTeam} />
      <TeamInfoHeader 
      team={displayTeam} 
      session={session}
      isMyTeam={isMyTeam}
      teamUuid={teamUuid} 
      onNameUpdate={setTeamName}
      onQuoteUpdate={setTeamQuote} 
      competitionSlug={competitionSlug}
      />
    </>
  );
}
