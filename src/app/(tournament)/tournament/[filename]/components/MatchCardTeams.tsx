"use client";

import React from 'react';
import type { TournamentMatch } from "../../types";
import { TeamNameHolder } from "./TeamNameHolder";
import { useBracket } from '../../useBracket';
import { type Team_t } from '@/gamerenderer/types';

type MatchCardTeamsProps = {
  data: TournamentMatch;
  hasByes: boolean;
  displayedTeam1Wins: number;
  displayedTeam2Wins: number;
  parent1Match?: TournamentMatch;
  parent2Match?: TournamentMatch;
};

export const MatchCardTeams = ({
  data,
  hasByes,
  displayedTeam1Wins,
  displayedTeam2Wins,
  parent1Match,
  parent2Match,
}: MatchCardTeamsProps) => {

  const { 
    isMatchAndParentsFullyUnveiled, 
    getUnveiledGameCount,
    setHoveringTeamId
  } = useBracket();
  
  const winnerDisplay: Team_t | null = React.useMemo(() => {
  const fullyUnveiled = getUnveiledGameCount(data.matchId) >= data.games.length;
  if (!fullyUnveiled) {
    return null;
  }
  return data.teamOneSeriesWins > data.teamTwoSeriesWins?
    "blue"
  : data.teamTwoSeriesWins > data.teamOneSeriesWins?
    "green"
  : null;
}, [data, getUnveiledGameCount]);

  return (
    <>

      <div 
      onMouseEnter={() => setHoveringTeamId(data.teamOneUuid)}
      onMouseLeave={() => setHoveringTeamId(null)}
      className={winnerDisplay === "blue"? "bg-[hsl(var(--team-blue-color)/0.25)] px-3" : "px-3"}>
        {!parent1Match ? (
          data.teamOneUuid !== null ? (
            <TeamNameHolder
              type="matched"
              teamName={data.teamOneName!}
              teamUuid={data.teamOneUuid}
              score={hasByes ? displayedTeam1Wins : null}
            />
          ) : (
            <TeamNameHolder type="bye" score={displayedTeam2Wins} />
          )
        ) : isMatchAndParentsFullyUnveiled(parent1Match.matchId) ? (
          data.teamOneUuid !== null ? (
            <TeamNameHolder
              type="matched"
              teamName={data.teamOneName!}
              teamUuid={data.teamOneUuid}
              score={hasByes ? displayedTeam1Wins : null}
            />
          ) : (
            <TeamNameHolder type="bye" score={displayedTeam1Wins} />
          )
        ) : (
          <div className="tournament-team-name-holder text-muted-foreground">
            ?
          </div>
        )}
      </div>

      <div 
      onMouseEnter={() => setHoveringTeamId(data.teamTwoUuid)}
      onMouseLeave={() => setHoveringTeamId(null)}
      className={winnerDisplay === "green"? "bg-[hsl(var(--team-green-color)/0.25)] px-3" : "px-3"}>
        {!parent2Match ? (
          data.teamTwoUuid !== null ? (
            <TeamNameHolder
              type="matched"
              teamName={data.teamTwoName!}
              teamUuid={data.teamTwoUuid}
              score={hasByes ? displayedTeam2Wins : null}
            />
          ) : (
            <TeamNameHolder type="bye" score={displayedTeam2Wins} />
          )
        ) : isMatchAndParentsFullyUnveiled(parent2Match.matchId) ? (
          data.teamTwoUuid !== null ? (
            <TeamNameHolder
              type="matched"
              teamName={data.teamTwoName!}
              teamUuid={data.teamTwoUuid}
              score={hasByes ? displayedTeam2Wins : null}
            />
          ) : (
            <TeamNameHolder type="bye" score={displayedTeam2Wins} />
          )
        ) : (
          <div className="tournament-team-name-holder text-muted-foreground">
            ?
          </div>
        )}
      </div>
    </>
  );
};
