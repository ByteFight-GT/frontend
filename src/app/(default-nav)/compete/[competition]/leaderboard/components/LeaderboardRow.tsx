"use client";

import React from "react";
import "../page.css";
import { LeaderboardDto } from "@/api/model";
import TeamName from "@/components/team-name";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ScrimmageButton } from "../../team/v2/ScrimmageButton";
import { EloDisplay, GLICKO_UNRATED } from "@/components/elo-display";
import { RankDisplay } from "@/components/rank-display";
import { useTeamStore } from "@/app/(default-nav)/team-utils/teamStore";
import { useCompetition } from "../../components/CompetitionProvider";

type LeaderboardRowProps = {
  isMyTeam: boolean;
  team: LeaderboardDto;
};

export const LeaderboardRow = ({ team, isMyTeam }: LeaderboardRowProps) => {
  const competition = useCompetition();
  const competitionSlug = competition.slug;
  const teamStore = useTeamStore();

  return (
    <>
      <div className="text-xl flex items-center">
        <RankDisplay rank={team.rank} />
      </div>

      <div className="text-xl flex items-center">
        <EloDisplay value={team.glicko} />
      </div>

      <div className="ellipsis">
        <h2>
          <TeamName
            asLink={true}
            showTeamTypeBadge={true}
            competitionSlug={competitionSlug}
            teamType={team.type}
            teamName={team.teamName}
            teamUuid={team.teamUuid}
          />
        </h2>
        {team.type !== "ta_bot" &&
          (team.members ? (
            <p className="text-xs text-secondary-foreground">
              {team.members?.map((member) => member.username).join(", ") ||
                "No members"}
            </p>
          ) : (
            <p className="text-xs italic text-muted-foreground">
              Members Hidden
            </p>
          ))}
      </div>

      <div className="overflow-x-hidden flex items-center">
        {team.teamQuote ? (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger className="max-w-full cursor-default">
                <p className="text-left ellipsis text-muted-foreground">
                  {team.teamQuote}
                </p>
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-xl">{team.teamQuote}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ) : (
          <p className="text-left italic text-muted-foreground">
            No team quote set
          </p>
        )}
      </div>

      {teamStore.hasTeam(competitionSlug) && (
        <ScrimmageButton
          noButtonText
          variant="secondary"
          isSelf={isMyTeam}
          teamUuid={team.teamUuid}
        />
      )}
    </>
  );
};
